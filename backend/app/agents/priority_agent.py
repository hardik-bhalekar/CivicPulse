from sqlalchemy.orm import Session
from app.models.issue import Issue, IssueStatus
from app.agents.trust_agent import calculate_trust_multiplier

def calculate_priority_score(db: Session, issue_id: str):
    """
    Priority Agent Pipeline:
    Combines Vision AI severity/confidence with User Trust Multiplier.
    """
    issue = db.query(Issue).filter(Issue.id == issue_id).first()
    if not issue:
        return
        
    trust_multiplier = calculate_trust_multiplier(db, issue_id)
    
    # Base Score from AI
    base_severity = issue.severity or 5
    ai_confidence = issue.ai_confidence or 0.5
    
    ai_score = (base_severity * 10) * ai_confidence
    
    priority_score = ai_score * trust_multiplier
    
    issue.priority_score = min(round(priority_score, 2), 100.0)
    issue.status = IssueStatus.classified
    db.commit()
    return issue.priority_score
