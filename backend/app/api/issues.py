from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Dict, Any
import uuid

from app.db.session import get_db
from app.models.issue import Issue, IssueMedia
from app.schemas.issue import IssueCreate, IssueResponse
from app.api.deps import get_current_user
from app.models.user import User
from app.agents.spatial_agent import get_spatial_data
from app.workers.tasks import process_issue_pipeline
from app.agents.vision_agent import analyze_issue_media

router = APIRouter()

class AnalyzeRequest(BaseModel):
    media_url: str
    description: str

@router.post("/analyze")
async def analyze_media(req: AnalyzeRequest):
    """Sync endpoint to run Vision Agent for frontend display."""
    result = await analyze_issue_media(req.media_url, req.description)
    return result

@router.get("/spatial")
def get_spatial_issues(db: Session = Depends(get_db)):
    """
    Returns geo-optimized payload for the Live Map clustering.
    """
    from datetime import datetime
    from app.models.issue import IssueStatus
    
    issues = db.query(Issue).filter(
        Issue.status.in_([IssueStatus.classified, IssueStatus.verified, IssueStatus.assigned, IssueStatus.in_progress])
    ).all()
    
    results = []
    now = datetime.utcnow()
    
    for issue in issues:
        sla_risk = "Green"
        if issue.sla_deadline:
            time_left = (issue.sla_deadline - now).total_seconds()
            if time_left < 0:
                sla_risk = "Breached"
            elif time_left < 43200:
                sla_risk = "Approaching"
                
        results.append({
            "id": str(issue.id),
            "latitude": issue.latitude,
            "longitude": issue.longitude,
            "category": issue.category,
            "risk_level": issue.risk_level.name if issue.risk_level else "low",
            "priority_score": float(issue.priority_score) if issue.priority_score else 0.0,
            "sla_risk": sla_risk,
            "department_id": str(issue.department_id) if issue.department_id else None,
            "routing_reason": issue.routing_reason
        })
    return results

class IssueResolution(BaseModel):
    resolution_media_url: str

@router.post("/{issue_id}/resolve")
def resolve_issue(
    issue_id: str,
    resolution_in: IssueResolution,
    db: Session = Depends(get_db)
):
    from app.agents.resolution_agent import process_resolution_verification
    issue = process_resolution_verification(db, issue_id, resolution_in.resolution_media_url)
    if not issue:
        raise HTTPException(status_code=404, detail="Issue not found")
    return {
        "status": issue.status.name,
        "confidence": issue.resolution_confidence,
        "reasoning": issue.resolution_reasoning
    }

@router.post("/", response_model=IssueResponse)
def create_issue(
    issue_in: IssueCreate, 
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    spatial_data = get_spatial_data(issue_in.latitude, issue_in.longitude)
    
    issue_code = f"ISSUE-{str(uuid.uuid4())[:8].upper()}"
    
    issue = Issue(
        issue_code=issue_code,
        title=issue_in.title,
        description=issue_in.description,
        latitude=issue_in.latitude,
        longitude=issue_in.longitude,
        ward=spatial_data.get("ward"),
        zone=spatial_data.get("zone"),
        district=spatial_data.get("district"),
        created_by=current_user.id
    )
    db.add(issue)
    db.flush()
    
    for media_in in issue_in.media:
        media = IssueMedia(
            issue_id=issue.id,
            media_url=media_in.media_url,
            media_type=media_in.media_type
        )
        db.add(media)
        
    db.commit()
    db.refresh(issue)
    
    media_url = issue_in.media[0].media_url if issue_in.media else ""
    background_tasks.add_task(
        process_issue_pipeline, 
        str(issue.id), 
        media_url, 
        issue.description
    )
    
    return issue

@router.get("/", response_model=List[IssueResponse])
def get_issues(db: Session = Depends(get_db)):
    issues = db.query(Issue).all()
    return issues
