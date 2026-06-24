from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from app.db.session import get_db
from app.agents.copilot_agent import query_civic_copilot

router = APIRouter()

class CopilotQuery(BaseModel):
    issue_id: str
    query: str

@router.post("/query")
def ask_copilot(query_in: CopilotQuery, db: Session = Depends(get_db)):
    answer = query_civic_copilot(db, query_in.issue_id, query_in.query)
    return {"answer": answer}
