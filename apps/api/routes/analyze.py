"""
Analyze endpoint - Expense analysis
"""
from fastapi import APIRouter, HTTPException
from apps.api.models import AnalyzeRequest, AnalyzeResponse
from services.orchestrator.tools import get_transactions
from services.orchestrator.agents.analyzer import analyze_expenses

router = APIRouter()

@router.post("/analyze", response_model=AnalyzeResponse)
async def analyze(request: AnalyzeRequest):
    """
    Analyze user expenses and generate insights
    """
    try:
        # Get transactions
        transactions = get_transactions(
            user_id=request.user_id,
            start_date=request.start_date,
            end_date=request.end_date,
            category=request.category
        )
        
        # Analyze
        result = await analyze_expenses(transactions)
        
        return AnalyzeResponse(
            summary=result["summary"],
            categories=result["categories"],
            insights=result["insights"],
            chart_data=result.get("chart_data")
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis error: {str(e)}")

