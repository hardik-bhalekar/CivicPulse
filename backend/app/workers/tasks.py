import asyncio
from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app.agents.vision_agent import analyze_issue_media
from app.agents.priority_agent import calculate_priority_score
from app.agents.routing_agent import route_issue_to_department
from app.models.issue import Issue, RiskLevel

async def process_issue_pipeline(issue_id: str, media_url: str, description: str):
    """
    Background Task Pipeline:
    1. Runs Vision Agent to classify image.
    2. Updates Database with Vision results.
    3. Runs Duplicate Detection.
    4. Runs Priority & Routing Agents.
    """
    vision_results = await analyze_issue_media(media_url, description)
    
    db: Session = SessionLocal()
    try:
        issue = db.query(Issue).filter(Issue.id == str(issue_id)).first()
        if issue and vision_results:
            issue.category = vision_results.get("category")
            issue.severity = vision_results.get("severity")
            issue.risk_level = vision_results.get("risk_level")
            issue.ai_confidence = vision_results.get("confidence")
            issue.ai_reasoning = vision_results.get("reasoning")
            issue.estimated_repair_cost = vision_results.get("estimated_repair_cost")
            issue.recommended_department = vision_results.get("recommended_department")
            issue.sla_hours = vision_results.get("sla_hours")
            
            # Duplicate Detection
            # Simple threshold ~50m (approx 0.00045 degrees)
            threshold = 0.00045
            duplicate = db.query(Issue).filter(
                Issue.id != issue.id,
                Issue.category == issue.category,
                Issue.latitude.between(issue.latitude - threshold, issue.latitude + threshold),
                Issue.longitude.between(issue.longitude - threshold, issue.longitude + threshold),
                Issue.duplicate_of == None  # Don't link to another duplicate
            ).first()
            
            if duplicate:
                issue.duplicate_of = duplicate.id
                duplicate.report_count = (duplicate.report_count or 1) + 1
            
            db.commit()
            
        calculate_priority_score(db, str(issue_id))
        route_issue_to_department(db, str(issue_id))
    except Exception as e:
        print(f"Pipeline Error: {e}")
    finally:
        db.close()
