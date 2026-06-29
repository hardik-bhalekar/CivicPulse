from pydantic import BaseModel
from typing import Optional, List
from uuid import UUID
from datetime import datetime
from app.models.issue import IssueStatus, RiskLevel
from typing import Any, Dict

class IssueMediaCreate(BaseModel):
    media_url: str
    media_type: str

class IssueCreate(BaseModel):
    title: str
    description: str
    latitude: float
    longitude: float
    media: Optional[List[IssueMediaCreate]] = []

class IssueResponse(BaseModel):
    id: UUID
    issue_code: Optional[str]
    title: str
    description: str
    category: Optional[str]
    severity: Optional[int]
    risk_level: Optional[RiskLevel]
    priority_score: Optional[float]
    ai_confidence: Optional[float]
    ai_reasoning: Optional[str]
    latitude: float
    longitude: float
    ward: Optional[str]
    zone: Optional[str]
    district: Optional[str]
    status: IssueStatus
    created_at: datetime
    
    report_count: Optional[int]
    verified_by_count: Optional[int]
    rejected_by_count: Optional[int]
    estimated_repair_cost: Optional[float]
    recommended_department: Optional[str]
    sla_hours: Optional[int]
    priority_breakdown: Optional[Dict[str, Any]]
    duplicate_of: Optional[UUID]
    
    class Config:
        from_attributes = True
