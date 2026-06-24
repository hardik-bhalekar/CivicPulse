from sqlalchemy import Column, String, Integer, DateTime, Enum
from sqlalchemy.dialects.postgresql import UUID
from app.db.session import Base
import enum
import uuid
import datetime

class UserRole(str, enum.Enum):
    citizen = 'citizen'
    officer = 'officer'
    admin = 'admin'

class User(Base):
    __tablename__ = 'users'

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String, nullable=False)
    role = Column(Enum(UserRole), default=UserRole.citizen)
    trust_score = Column(Integer, default=0)
    total_reports = Column(Integer, default=0)
    total_verifications = Column(Integer, default=0)
    avatar_url = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
