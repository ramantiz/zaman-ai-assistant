"""
FastAPI main application for Zaman AI Banking Assistant
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Create FastAPI app
app = FastAPI(
    title="Zaman AI Banking Assistant API",
    description="HackNU 2025 - Multimodal AI Banking Assistant",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import routes after app creation to avoid circular imports
from apps.api.routes import chat, analyze, recommend, voice, goals, transactions, reports

# Include routers
app.include_router(chat.router, prefix="/api", tags=["chat"])
app.include_router(analyze.router, prefix="/api", tags=["analyze"])
app.include_router(recommend.router, prefix="/api", tags=["recommend"])
app.include_router(voice.router, prefix="/api", tags=["voice"])
app.include_router(goals.router, prefix="/api", tags=["goals"])
app.include_router(transactions.router, prefix="/api", tags=["transactions"])
app.include_router(reports.router, prefix="/api", tags=["reports"])

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Zaman AI Banking Assistant API",
        "version": "1.0.0",
        "status": "running"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "api": "operational",
        "database": "connected",
        "llm": "available"
    }

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("API_PORT", 8000))
    uvicorn.run("apps.api.main:app", host="0.0.0.0", port=port, reload=True)

