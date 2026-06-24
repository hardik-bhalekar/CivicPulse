import os
from google import genai
from sqlalchemy.orm import Session
from app.models.issue import Issue
from datetime import datetime

def query_civic_copilot(db: Session, issue_id: str, user_query: str) -> str:
    """
    Context-aware Civic Copilot.
    Injects the full lifecycle of the specific issue into the prompt.
    """
    client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
    
    issue = db.query(Issue).filter(Issue.id == issue_id).first()
    if not issue:
        return "I'm sorry, but I cannot find that issue in the Civic Registry."
        
    # Construct Context String
    now = datetime.utcnow()
    sla_info = "No SLA set."
    if issue.sla_deadline:
        hours_left = (issue.sla_deadline - now).total_seconds() / 3600
        if hours_left < 0:
            sla_info = f"SLA Breached by {abs(hours_left):.1f} hours."
        else:
            sla_info = f"{hours_left:.1f} hours remaining."
            
    context = f"""
    You are the CivicPulse Copilot, a decision-support and civic transparency assistant.
    You must answer the citizen's or officer's query based ONLY on the following issue lifecycle context.
    Keep answers concise, professional, and explicitly cite the timeline data. Do not make up any data.
    
    --- ISSUE LIFECYCLE CONTEXT ---
    ID: {issue.id}
    Category: {issue.category}
    Status: {issue.status.name if issue.status else 'Unknown'}
    AI Priority Score: {issue.priority_score}
    Routing Reason: {issue.routing_reason}
    Verification Status: Verified by {issue.verification_count} citizens (Score: {issue.verification_score}/{issue.verification_threshold})
    Verification Reasoning: {issue.verification_reason}
    SLA Status: {sla_info}
    Resolution Confidence: {issue.resolution_confidence}
    Resolution Reasoning: {issue.resolution_reasoning}
    -------------------------------
    """
    
    prompt = f"{context}\n\nUser Query: {user_query}\nCopilot Answer:"
    
    try:
        response = client.models.generate_content(
            model='gemini-2.5-pro',
            contents=prompt,
        )
        return response.text
    except Exception as e:
        print(f"Copilot API Error: {e}")
        return "The Civic Assistant is currently offline. Please review the timeline data directly."
