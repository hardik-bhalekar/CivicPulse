from sqlalchemy.orm import Session
from app.models.issue import Issue, IssueStatus
from app.models.user import User
from app.models.verification import IssueVerification, VerificationVote

def calculate_verification_threshold(ai_confidence: float) -> float:
    if ai_confidence >= 0.90:
        return 1.0
    elif ai_confidence >= 0.80:
        return 2.0
    elif ai_confidence >= 0.70:
        return 3.0
    elif ai_confidence >= 0.60:
        return 4.0
    else:
        return 5.0

def get_trust_weight(trust_score: int) -> float:
    if trust_score <= 20:
        return 1.0 # New Citizen
    elif trust_score <= 50:
        return 1.5 # Trusted Reporter
    elif trust_score <= 80:
        return 2.0 # Community Hero
    else:
        return 3.0 # Civic Champion

def process_verification(db: Session, issue_id: str, verifier_id: str, vote_type: VerificationVote, ip_address: str):
    """
    Verification Agent Pipeline:
    Processes a citizen's vote, calculates weighted scores, checks against dynamic thresholds,
    and transitions issue to VERIFIED if thresholds are met.
    """
    issue = db.query(Issue).filter(Issue.id == issue_id).first()
    verifier = db.query(User).filter(User.id == verifier_id).first()
    
    if not issue or not verifier:
        return None
        
    # Prevent duplicate votes
    existing_vote = db.query(IssueVerification).filter(
        (IssueVerification.issue_id == issue_id) & 
        ((IssueVerification.user_id == verifier_id) | (IssueVerification.ip_address == ip_address))
    ).first()
    
    if existing_vote:
        raise ValueError("User or IP has already verified this issue.")
        
    # Set dynamic threshold if not set
    if not issue.verification_threshold:
        issue.verification_threshold = calculate_verification_threshold(issue.ai_confidence or 0.0)
        
    # Calculate weight based on trust score tier
    weight = get_trust_weight(verifier.trust_score or 0)
    
    # Store the verification vote
    verification = IssueVerification(
        issue_id=issue.id,
        user_id=verifier.id,
        ip_address=ip_address,
        vote_type=vote_type,
        weight=weight
    )
    db.add(verification)
    
    # Update Issue verification score
    if vote_type == VerificationVote.valid:
        issue.verification_score += weight
        issue.verified_by_count = (issue.verified_by_count or 0) + 1
    elif vote_type == VerificationVote.invalid:
        issue.verification_score -= weight
        issue.rejected_by_count = (issue.rejected_by_count or 0) + 1
        
    issue.verification_count = (issue.verification_count or 0) + 1
    
    # Check threshold for VERIFIED transition
    if issue.verification_score >= issue.verification_threshold and issue.status != IssueStatus.verified:
        issue.status = IssueStatus.verified
        
        # Explainability tracking
        contributors = db.query(IssueVerification).filter(IssueVerification.issue_id == issue.id).all()
        contributors.append(verification) # Add the current one since it's not flushed
        
        reason = f"Verified because: AI Confidence: {issue.ai_confidence}\nSupporting Votes:\n"
        for v in contributors:
            tier = "New Citizen"
            if v.weight == 1.5: tier = "Trusted Reporter"
            elif v.weight == 2.0: tier = "Community Hero"
            elif v.weight == 3.0: tier = "Civic Champion"
            reason += f"- {tier} (+{v.weight})\n"
        reason += f"Total Verification Score: {issue.verification_score}\nThreshold: {issue.verification_threshold}"
        
        issue.verification_reason = reason
        
        # Reward original reporter
        reporter = db.query(User).filter(User.id == issue.created_by).first()
        if reporter:
            reporter.trust_score = min((reporter.trust_score or 50) + 10, 100)
            
    # Small reward for the verifier
    verifier.trust_score = min((verifier.trust_score or 0) + 1, 100)
    
    db.commit()
    db.refresh(issue)
    return issue
