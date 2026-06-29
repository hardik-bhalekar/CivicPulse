from sqlalchemy.orm import Session
from app.models.issue import Issue, IssueStatus
from app.agents.trust_agent import calculate_trust_multiplier

def calculate_priority_score(db: Session, issue_id: str):
    """
    Priority Agent Pipeline:
    Combines Vision AI severity, Trust Multiplier, Duplicates, and SLA risk into a comprehensive breakdown.
    """
    issue = db.query(Issue).filter(Issue.id == issue_id).first()
    if not issue:
        return
        
    trust_multiplier = calculate_trust_multiplier(db, issue_id)
    
    # Calculate components
    base_severity = issue.severity or 5
    severity_score = (base_severity * 5) # Up to +50
    
    # Population / Risk density (mocking using trust multiplier or risk level)
    risk_multipliers = {"low": 5, "medium": 10, "high": 15, "critical": 20}
    population_risk_score = risk_multipliers.get(issue.risk_level.name if issue.risk_level else "medium", 10)
    
    # Duplicate reports boost priority
    duplicate_count = issue.report_count - 1 if issue.report_count else 0
    duplicate_score = min(duplicate_count * 5, 20) # Cap at +20
    
    # SLA Risk (mock for now, assume baseline +12 if SLA hours is low)
    sla_score = 15 if issue.sla_hours and issue.sla_hours <= 24 else 5
    
    # Community Verification
    verification_score = min((issue.verified_by_count or 0) * 2, 10) # Cap at +10
    
    # Calculate Total
    total_score = severity_score + population_risk_score + duplicate_score + sla_score + verification_score
    
    # Cap total at 100
    final_score = min(total_score, 100)
    
    # Save Breakdown
    breakdown = {
        "Severity": severity_score,
        "Population / Risk": population_risk_score,
        "Duplicate Count": duplicate_score,
        "SLA Risk": sla_score,
        "Verification": verification_score
    }
    
    issue.priority_score = final_score
    issue.priority_breakdown = breakdown
    issue.status = IssueStatus.classified
    db.commit()
    return final_score
