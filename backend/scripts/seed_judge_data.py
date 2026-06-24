import os
import random
import uuid
from datetime import datetime, timedelta
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
import sys
import argparse

# Add app to path to import models
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app.core.config import settings
from app.models.user import User, UserRole
from app.models.department import Department
from app.models.issue import Issue, IssueStatus, RiskLevel
from app.models.verification import IssueVerification

def get_random_date(days_back=90):
    start_date = datetime.utcnow() - timedelta(days=days_back)
    random_days = random.randrange(days_back)
    random_seconds = random.randrange(86400)
    return start_date + timedelta(days=random_days, seconds=random_seconds)

def seed_database():
    engine = create_engine(settings.DATABASE_URL)
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = SessionLocal()

    print("Cleaning database...")
    db.query(Issue).delete()
    db.query(Department).delete()
    db.query(User).delete()
    db.commit()

    print("Seeding Departments...")
    depts = [
        Department(id=uuid.uuid4(), name="Road Department", code="ROAD_DEPT"),
        Department(id=uuid.uuid4(), name="Water Department", code="WATER_DEPT"),
        Department(id=uuid.uuid4(), name="Sanitation Department", code="SANITATION_DEPT"),
        Department(id=uuid.uuid4(), name="Electrical Department", code="ELEC_DEPT"),
        Department(id=uuid.uuid4(), name="Public Works", code="PUBLIC_WORKS")
    ]
    db.add_all(depts)
    db.commit()
    
    dept_map = {d.name: d.id for d in depts}

    print("Seeding Citizens...")
    citizens = []
    for i in range(75):
        c = User(
            id=uuid.uuid4(),
            email=f"citizen{i}@civicpulse.org",
            hashed_password="mocked_hashed_password",
            full_name=f"Demo Citizen {i}",
            role=UserRole.citizen,
            trust_score=random.randint(20, 150),
            total_reports=random.randint(1, 15)
        )
        citizens.append(c)
    
    # Add one admin and one officer for demo purposes
    admin = User(id=uuid.uuid4(), email="admin@civicpulse.org", hashed_password="mock", full_name="Admin Chief", role=UserRole.admin)
    officer = User(id=uuid.uuid4(), email="officer@civicpulse.org", hashed_password="mock", full_name="Ops Commander", role=UserRole.officer)
    db.add(admin)
    db.add(officer)
    db.add_all(citizens)
    db.commit()

    print("Seeding Issues (350+ records)...")
    issues = []
    
    # Status distribution
    def get_status():
        r = random.random()
        if r < 0.25: return IssueStatus.resolved
        elif r < 0.45: return IssueStatus.in_progress
        elif r < 0.65: return IssueStatus.assigned
        elif r < 0.80: return IssueStatus.verified
        elif r < 0.90: return IssueStatus.created
        else: return IssueStatus.duplicate
        
    def create_issue_batch(ward, zone, lat_base, lon_base, count, category, dept_name, severity_base=5, risk=RiskLevel.medium):
        for _ in range(count):
            created_at = get_random_date()
            status = get_status()
            
            # Ward 17 Narrative overrides (32 potholes, 14 repaired)
            if ward == "Ward 17" and category == "Road Damage":
                if len([i for i in issues if i.ward == "Ward 17" and i.status == IssueStatus.resolved]) < 14:
                    status = IssueStatus.resolved
                else:
                    status = IssueStatus.in_progress
                    
            issue = Issue(
                id=uuid.uuid4(),
                issue_code=f"CP-{random.randint(10000,99999)}",
                title=f"{category} reported in {ward}",
                description=f"Automated demo data for {category}.",
                category=category,
                severity=min(10, severity_base + random.randint(0, 3)),
                priority_score=random.randint(40, 95),
                risk_level=risk,
                ai_confidence=random.uniform(0.7, 0.98),
                latitude=lat_base + random.uniform(-0.01, 0.01),
                longitude=lon_base + random.uniform(-0.01, 0.01),
                ward=ward,
                zone=zone,
                department_id=dept_map[dept_name],
                routing_reason=f"Category '{category}' auto-assigned to {dept_name} based on spatial heuristics.",
                verification_score=random.randint(10, 50),
                verification_threshold=30,
                status=status,
                created_by=random.choice(citizens).id,
                created_at=created_at,
                updated_at=created_at + timedelta(days=1)
            )
            issues.append(issue)

    # Ward 17 Narrative (32 potholes)
    create_issue_batch("Ward 17", "Shivajinagar", 18.5304, 73.8467, 32, "Road Damage", "Road Department", 8, RiskLevel.critical)
    
    # Ward 22 Narrative (Water leak cluster)
    create_issue_batch("Ward 22", "Kothrud", 18.5004, 73.8167, 45, "Water Leakage", "Water Department", 7, RiskLevel.high)
    
    # Ward 9 Narrative (Garbage hotspot)
    create_issue_batch("Ward 9", "Hadapsar", 18.5089, 73.9259, 50, "Waste Management", "Sanitation Department", 6, RiskLevel.medium)

    # Random background noise across other wards
    wards = [
        ("Ward 1", "Yerawada", 18.5538, 73.8967),
        ("Ward 3", "Viman Nagar", 18.5663, 73.9126),
        ("Ward 11", "Swargate", 18.5018, 73.8586),
        ("Ward 14", "Deccan", 18.5167, 73.8400),
        ("Ward 25", "Aundh", 18.5580, 73.8075)
    ]
    categories = [
        ("Streetlight Failure", "Electrical Department"),
        ("Public Property Damage", "Public Works"),
        ("Drainage Overflow", "Water Department")
    ]
    
    for _ in range(250):
        w = random.choice(wards)
        c = random.choice(categories)
        create_issue_batch(w[0], w[1], w[2], w[3], 1, c[0], c[1], random.randint(3, 8), random.choice(list(RiskLevel)))

    db.add_all(issues)
    db.commit()
    print(f"Successfully seeded {len(issues)} issues across Pune.")
    
if __name__ == "__main__":
    seed_database()
