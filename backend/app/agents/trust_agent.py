from sqlalchemy.orm import Session
from app.models.issue import Issue
from app.models.user import User

def calculate_trust_multiplier(db: Session, issue_id: str) -> float:
    """
    Trust Agent Pipeline:
    Calculates the User Trust Multiplier and rewards the user.
    """
    issue = db.query(Issue).filter(Issue.id == issue_id).first()
    if not issue:
        return 1.0
        
    user = db.query(User).filter(User.id == issue.created_by).first()
    
    # User Trust contribution
    user_trust = user.trust_score if user and user.trust_score else 50
    trust_multiplier = 1.0 + ((user_trust - 50) / 100.0) 
    
    # Reward user for reporting
    if user:
        user.total_reports = (user.total_reports or 0) + 1
        user.trust_score = min((user.trust_score or 50) + 2, 100)
        db.commit()
        
    return trust_multiplier
