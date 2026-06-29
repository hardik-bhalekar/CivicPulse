from sqlalchemy import Column, String, Integer, Float, DateTime, Enum, ForeignKey, Numeric, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
import enum
import uuid
import datetime

from app.db.session import Base

class IssueStatus(enum.Enum):
    created = "created"
    classified = "classified"
    pending_verification = "pending_verification"
    verified = "verified"
    assigned = "assigned"
    in_progress = "in_progress"
    manual_review = "manual_review"
    resolved = "resolved"
    closed = "closed"
    rejected = 'rejected'
    duplicate = 'duplicate'
    escalated = 'escalated'

class RiskLevel(str, enum.Enum):
    low = 'low'
    medium = 'medium'
    high = 'high'
    critical = 'critical'

class Issue(Base):
    __tablename__ = 'issues'

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    issue_code = Column(String, unique=True, index=True)
    title = Column(String)
    description = Column(String)
    category = Column(String)
    severity = Column(Integer)
    priority_score = Column(Numeric)
    risk_level = Column(Enum(RiskLevel))
    
    ai_confidence = Column(Float)
    ai_reasoning = Column(String)
    
    latitude = Column(Float)
    longitude = Column(Float)
    
    ward = Column(String)
    zone = Column(String)
    district = Column(String)
    
    status = Column(Enum(IssueStatus), default=IssueStatus.created)
    created_by = Column(UUID(as_uuid=True), ForeignKey('users.id'))
    department_id = Column(UUID(as_uuid=True), ForeignKey('departments.id'), nullable=True)
    sla_deadline = Column(DateTime, nullable=True)
    routing_reason = Column(String, nullable=True)
    
    verification_score = Column(Float, default=0.0)
    verification_threshold = Column(Float, nullable=True)
    verification_reason = Column(String, nullable=True)
    
    resolution_confidence = Column(Float, nullable=True)
    resolution_reasoning = Column(String, nullable=True)
    
    duplicate_of = Column(UUID(as_uuid=True), ForeignKey('issues.id'), nullable=True)
    report_count = Column(Integer, default=1)
    
    verified_by_count = Column(Integer, default=0)
    rejected_by_count = Column(Integer, default=0)
    
    estimated_repair_cost = Column(Numeric, nullable=True)
    recommended_department = Column(String, nullable=True)
    sla_hours = Column(Integer, nullable=True)
    
    priority_breakdown = Column(JSON, nullable=True)
    
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    media = relationship("IssueMedia", back_populates="issue")
    department = relationship("Department", back_populates="issues")
    verifications = relationship("IssueVerification", back_populates="issue")

class IssueMedia(Base):
    __tablename__ = 'issue_media'
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    issue_id = Column(UUID(as_uuid=True), ForeignKey('issues.id'))
    media_url = Column(String)
    media_type = Column(String)
    
    # We will add pgvector embedding column here later
    
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    issue = relationship("Issue", back_populates="media")
