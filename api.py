from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional, Any
import os
import sqlite3
import logging

from database import setup_database, get_all_flights, sync_live_planes_to_db
from agent import FlightDisruptionAgent
from translator_utils import get_text, LANGUAGES

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Flight Recovery API")

# Enable CORS for the mobile app
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize agent
setup_database()
agent = FlightDisruptionAgent()

class ChatRequest(BaseModel):
    message: str
    language: str = "English"
    data_source: Optional[str] = "All"

class SyncResponse(BaseModel):
    live_planes: int
    materialized_flights: int
    errors: int
    error_msg: Optional[str] = None

@app.get("/")
def read_root():
    return {"status": "online", "message": "Flight Recovery API is running"}

@app.post("/chat")
def chat(request: ChatRequest):
    try:
        # Map data source filter
        filter_map = {
            "All": None,
            "Live Only": "opensky",
            "Fake Only": "fake"
        }
        data_source = filter_map.get(request.data_source, None)
        
        # Get agent response
        response, ranked_flights = agent.run(request.message, data_source=data_source)
        
        # Get language code
        lang_code = LANGUAGES.get(request.language, "en")
        
        # Translate response if needed
        translated_response = get_text(response, lang_code)
        
        # Prepare ranked flights with explanations
        flights_with_info = []
        for flight, score in ranked_flights:
            explanation = agent.ranking_engine.generate_explanation(
                flight, 
                score,
                accessibility_requested="mobility" in request.message.lower() or "disability" in request.message.lower()
            )
            
            # Translate explanation
            translated_explanation = get_text(explanation, lang_code)
            
            flights_with_info.append({
                "flight": flight,
                "score": score,
                "explanation": translated_explanation
            })
            
        return {
            "response": translated_response,
            "flights": flights_with_info
        }
    except Exception as e:
        logger.error(f"Error in chat endpoint: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/sync", response_model=SyncResponse)
def sync_data():
    try:
        stats = sync_live_planes_to_db()
        return stats
    except Exception as e:
        logger.error(f"Error in sync endpoint: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/stats")
def get_stats():
    try:
        conn = sqlite3.connect("flights.db")
        cursor = conn.cursor()
        cursor.execute("SELECT COUNT(*) FROM flights")
        count = cursor.fetchone()[0]
        conn.close()
        return {"flight_count": count}
    except Exception as e:
        return {"flight_count": 0, "error": str(e)}

@app.get("/languages")
def get_languages():
    return {"languages": list(LANGUAGES.keys())}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
