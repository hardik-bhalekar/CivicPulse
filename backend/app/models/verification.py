from sqlalchemy import Column, String, Float, DateTime, ForeignKey, Enum
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
import uuid
import datetime
import enum

from app.db.session import Base

class VerificationVote(enum.Enum):
    valid = "valid"
    invalid = "invalid"
    resolved = "resolved"

class IssueVerification(Base):
    __tablename__ = 'issue_verifications'

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    issue_id = Column(UUID(as_uuid=True), ForeignKey('issues.id', ondelete="CASCADE"), nullable=False)
    user_id = Column(UUID(as_uuid=True), ForeignKey('users.id'), nullable=False)
    ip_address = Column(String, nullable=True)
    
    vote_type = Column(Enum(VerificationVote), nullable=False)
    weight = Column(Float, nullable=False, default=1.0)
    
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    issue = relationship("Issue", back_populates="verifications")
    user = relationship("User")
