import os
from typing import Dict, Any

async def analyze_issue_media(media_url: str, description: str) -> Dict[str, Any]:
    """
    Vision Agent: Analyzes uploaded media to classify the infrastructure issue.
    Strictly uses SRS Categories:
    - Road Damage
    - Water Leakage
    - Streetlight Failure
    - Waste Management
    - Public Safety
    
    Returns: Category, Severity, Risk, Confidence, Reasoning.
    """
    api_key = os.environ.get("GEMINI_API_KEY")
    
    if not api_key:
        print(f"Vision Agent: Mocking analysis for {media_url}")
        desc_lower = description.lower()
        
        if "pothole" in desc_lower or "road" in desc_lower:
            return {
                "category": "Road Damage",
                "severity": 8,
                "risk_level": "high",
                "confidence": 0.94,
                "reasoning": "Visible deep crater in the asphalt spanning approximately 2 feet. High risk to two-wheelers."
            }
        elif "light" in desc_lower or "dark" in desc_lower:
            return {
                "category": "Streetlight Failure",
                "severity": 4,
                "risk_level": "medium",
                "confidence": 0.85,
                "reasoning": "Streetlight bulb appears burnt out. Surrounding area is poorly illuminated, causing moderate safety concern."
            }
        elif "water" in desc_lower or "flood" in desc_lower or "pipe" in desc_lower:
            return {
                "category": "Water Leakage",
                "severity": 9,
                "risk_level": "critical",
                "confidence": 0.95,
                "reasoning": "Active water leakage detected under pressure. Pooling water indicates potential sinkhole formation."
            }
        elif "garbage" in desc_lower or "waste" in desc_lower:
            return {
                "category": "Waste Management",
                "severity": 6,
                "risk_level": "medium",
                "confidence": 0.88,
                "reasoning": "Overflowing public bin causing sanitation risk."
            }
        else:
            return {
                "category": "Public Safety",
                "severity": 5,
                "risk_level": "medium",
                "confidence": 0.70,
                "reasoning": "Anomaly detected impacting public safety."
            }
            
    # Production implementation placeholder for Google Gemini
    return {}
