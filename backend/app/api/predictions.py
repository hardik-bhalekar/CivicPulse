from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.agents.prediction_agent import generate_spatial_forecast
from app.models.issue import Issue, IssueStatus
from app.models.department import Department

router = APIRouter()

@router.get("/forecast")
def get_prediction_forecast(horizon: int = 7, db: Session = Depends(get_db)):
    """
    Generates the AI prediction forecast using the database context.
    horizon: 7 or 30
    """
    open_issues = db.query(Issue).filter(
        Issue.status.in_([IssueStatus.classified, IssueStatus.verified, IssueStatus.in_progress])
    ).count()
    
    depts = db.query(Department).all()
    dept_context = ", ".join([f"{d.name}" for d in depts])
    
    context = f"City currently has {open_issues} active issues across departments: {dept_context}. High density observed in central wards."
    
    forecasts = generate_spatial_forecast(context, horizon)
    
    avg_risk = sum(f.get("risk_score", 0.5) for f in forecasts) / max(len(forecasts), 1)
    city_health = int(max(0, 100 - (avg_risk * 50) - min(open_issues, 20)))
    
    ward_health = {}
    for f in forecasts:
        ward_health[f.get("ward")] = int(100 - (f.get("risk_score", 0.5) * 100))
        
    return {
        "city_health": city_health,
        "ward_health": ward_health,
        "forecasts": forecasts
    }
