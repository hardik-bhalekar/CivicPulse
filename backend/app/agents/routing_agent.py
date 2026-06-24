from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from app.models.issue import Issue, IssueStatus, RiskLevel
from app.models.department import Department

ROUTING_MAP = {
    "Road Damage": "Road Department",
    "Water Leakage": "Water Department",
    "Streetlight Failure": "Electrical Department",
    "Waste Management": "Sanitation Department",
    "Public Safety": "Public Works Department"
}

def route_issue_to_department(db: Session, issue_id: str):
    """
    Routing Agent Pipeline:
    Department-first Routing based on exact SRS categories.
    """
    issue = db.query(Issue).filter(Issue.id == issue_id).first()
    if not issue or not issue.category:
        return
        
    target_dept_name = ROUTING_MAP.get(issue.category, "Public Works Department")
    department = db.query(Department).filter(Department.name == target_dept_name).first()
    
    if department:
        issue.department_id = department.id
        
    # SLA Calculation
    now = datetime.utcnow()
    if issue.risk_level == RiskLevel.critical:
        issue.sla_deadline = now + timedelta(hours=24)
    elif issue.risk_level == RiskLevel.high:
        issue.sla_deadline = now + timedelta(days=3)
    elif issue.risk_level == RiskLevel.medium:
        issue.sla_deadline = now + timedelta(days=7)
    else:
        issue.sla_deadline = now + timedelta(days=14)
        
    issue.status = IssueStatus.assigned
    
    risk_level_str = issue.risk_level.name.capitalize() if issue.risk_level else "Unknown"
    ward_str = issue.ward or "Unknown"
    issue.routing_reason = f"Assigned to {target_dept_name} because Category = {issue.category}, Severity = {issue.severity}, Priority = {risk_level_str}, Ward = {ward_str}"
    
    db.commit()
    return issue
