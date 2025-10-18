"""
Chat endpoint - Main conversational interface
"""
from fastapi import APIRouter, HTTPException
from apps.api.models import ChatRequest, ChatResponse
from services.orchestrator.agent import run_orchestrator
import uuid

router = APIRouter()

@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Main chat endpoint that routes to appropriate agents
    """
    try:
        # Generate session ID if not provided
        session_id = request.session_id or str(uuid.uuid4())
        
        # Run orchestrator
        result = await run_orchestrator(
            user_id=request.user_id,
            message=request.message,
            session_id=session_id,
            context=request.context or {}
        )
        
        return ChatResponse(
            message=result.get("message", ""),
            agent=result.get("agent"),
            data=result.get("data"),
            session_id=session_id
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat error: {str(e)}")

