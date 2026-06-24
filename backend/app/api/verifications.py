from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from pydantic import BaseModel
from app.db.session import get_db
from app.api.deps import get_current_user
from app.models.user import User
from app.models.verification import VerificationVote
from app.agents.verification_agent import process_verification

router = APIRouter()

class VerificationCreate(BaseModel):
    vote_type: VerificationVote

@router.post("/{issue_id}/verify")
def verify_issue(
    issue_id: str,
    verification_in: VerificationCreate,
    request: Request,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    ip_address = request.client.host if request.client else "unknown"
    
    try:
        issue = process_verification(
            db=db,
            issue_id=issue_id,
            verifier_id=str(current_user.id),
            vote_type=verification_in.vote_type,
            ip_address=ip_address
        )
        if not issue:
            raise HTTPException(status_code=404, detail="Issue not found")
        return {
            "status": "success", 
            "verification_score": issue.verification_score,
            "is_verified": issue.status.name == "verified"
        }
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
