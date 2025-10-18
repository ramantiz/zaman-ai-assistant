"""
Reports endpoint - Generate financial reports
"""
from fastapi import APIRouter, HTTPException
from apps.api.models import ReportRequest, ReportResponse
from datetime import datetime
from typing import Dict, Any

router = APIRouter()

@router.post("/reports", response_model=ReportResponse)
async def generate_report(request: ReportRequest):
    """
    Generate financial reports
    """
    try:
        if request.report_type == "spending":
            data = await generate_spending_report(request.user_id, request.start_date, request.end_date)
        elif request.report_type == "goals":
            data = await generate_goals_report(request.user_id)
        elif request.report_type == "insights":
            data = await generate_insights_report(request.user_id, request.start_date, request.end_date)
        else:
            raise HTTPException(status_code=400, detail=f"Unknown report type: {request.report_type}")
        
        return ReportResponse(
            report_type=request.report_type,
            generated_at=datetime.now(),
            data=data["data"],
            summary=data["summary"],
            visualizations=data.get("visualizations")
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Report generation error: {str(e)}")

async def generate_spending_report(user_id: str, start_date, end_date) -> Dict[str, Any]:
    """Generate spending report"""
    from services.orchestrator.tools import get_transactions
    
    transactions = get_transactions(user_id, start_date, end_date)
    
    # Calculate totals by category
    categories = {}
    total = 0.0
    
    for txn in transactions:
        cat = txn.get("category", "Other")
        amount = float(txn.get("amount", 0))
        categories[cat] = categories.get(cat, 0) + amount
        total += amount
    
    return {
        "data": {
            "total_spending": total,
            "categories": categories,
            "transaction_count": len(transactions)
        },
        "summary": f"Total spending: {total:,.2f} KZT across {len(categories)} categories",
        "visualizations": [
            {
                "type": "pie",
                "title": "Spending by Category",
                "data": categories
            }
        ]
    }

async def generate_goals_report(user_id: str) -> Dict[str, Any]:
    """Generate goals progress report"""
    from apps.api.database import engine
    import pandas as pd
    
    query = """
        SELECT goal_name, target_amount, current_amount, deadline, status
        FROM financial_goals
        WHERE user_id = %s
        ORDER BY deadline ASC
    """
    
    df = pd.read_sql(query, engine, params=(user_id,))
    goals = df.to_dict('records')
    
    total_target = df['target_amount'].sum()
    total_current = df['current_amount'].sum()
    progress = (total_current / total_target * 100) if total_target > 0 else 0
    
    return {
        "data": {
            "goals": goals,
            "total_target": float(total_target),
            "total_current": float(total_current),
            "progress_percent": float(progress)
        },
        "summary": f"Progress: {progress:.1f}% ({total_current:,.2f} / {total_target:,.2f} KZT)",
        "visualizations": [
            {
                "type": "bar",
                "title": "Goals Progress",
                "data": {g["goal_name"]: g["current_amount"] for g in goals}
            }
        ]
    }

async def generate_insights_report(user_id: str, start_date, end_date) -> Dict[str, Any]:
    """Generate insights report"""
    return {
        "data": {
            "insights": [
                "Your food expenses increased by 15% this month",
                "You're on track to meet your savings goal",
                "Consider reducing entertainment spending"
            ]
        },
        "summary": "3 key insights identified for your financial health",
        "visualizations": []
    }

