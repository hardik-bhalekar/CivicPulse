from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from datetime import datetime
from app.db.session import get_db
from app.models.department import Department
from app.models.issue import Issue, IssueStatus, RiskLevel

router = APIRouter()

@router.get("/workload")
def get_department_workload(db: Session = Depends(get_db)):
    """
    Returns department analytics and dynamically calculates `department_workload_score`:
    open_issues + (critical_issues * 2) + (sla_risks * 3)
    """
    departments = db.query(Department).all()
    results = []
    
    now = datetime.utcnow()
    
    for dept in departments:
        open_issues_query = db.query(Issue).filter(
            Issue.department_id == dept.id,
            Issue.status.in_([IssueStatus.created, IssueStatus.classified, IssueStatus.verified, IssueStatus.assigned, IssueStatus.in_progress])
        )
        
        open_count = open_issues_query.count()
        critical_count = open_issues_query.filter(Issue.risk_level == RiskLevel.critical).count()
        
        # SLA Risks (breached or approaching within 12 hours)
        sla_risks = 0
        issues = open_issues_query.all()
        for issue in issues:
            if issue.sla_deadline and (issue.sla_deadline < now or (issue.sla_deadline - now).total_seconds() < 43200):
                sla_risks += 1
                
        workload_score = open_count + (critical_count * 2) + (sla_risks * 3)
        
        results.append({
            "department_id": str(dept.id),
            "department_name": dept.name,
            "open_issues": open_count,
            "critical_issues": critical_count,
            "sla_risks": sla_risks,
            "workload_score": workload_score
        })
        
    return results
