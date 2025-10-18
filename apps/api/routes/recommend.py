"""
Recommend endpoint - Product recommendations
"""
from fastapi import APIRouter, HTTPException
from apps.api.models import RecommendRequest, RecommendResponse, ProductRecommendation
from services.orchestrator.agents.recommender import recommend_products

router = APIRouter()

@router.post("/recommend", response_model=RecommendResponse)
async def recommend(request: RecommendRequest):
    """
    Get Islamic banking product recommendations
    """
    try:
        result = await recommend_products(
            user_id=request.user_id,
            goal=request.goal,
            amount=request.amount,
            risk_tolerance=request.risk_tolerance
        )
        
        products = [
            ProductRecommendation(**p) for p in result["products"]
        ]
        
        return RecommendResponse(
            message=result["message"],
            products=products
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Recommendation error: {str(e)}")

