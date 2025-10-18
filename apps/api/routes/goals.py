"""
Goals endpoint - Financial goal management
"""
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from apps.api.models import GoalCreate, Goal
from apps.api.database import get_db
from typing import List
import uuid

router = APIRouter()

@router.post("/goals", response_model=Goal)
async def create_goal(goal: GoalCreate, db: Session = Depends(get_db)):
    """
    Create a new financial goal
    """
    try:
        from services.orchestrator.tools import create_goal as create_goal_tool
        
        result = create_goal_tool(
            user_id=goal.user_id,
            goal_name=goal.goal_name,
            target_amount=goal.target_amount,
            deadline=goal.deadline,
            category=goal.category,
            priority=goal.priority
        )
        
        return result
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Goal creation error: {str(e)}")

@router.get("/goals/{user_id}", response_model=List[Goal])
async def get_goals(user_id: str, db: Session = Depends(get_db)):
    """
    Get all goals for a user
    """
    try:
        query = """
            SELECT * FROM financial_goals 
            WHERE user_id = %s 
            ORDER BY created_at DESC
        """
        
        # Execute query (simplified - should use SQLAlchemy models)
        from apps.api.database import engine
        import pandas as pd
        
        df = pd.read_sql(query, engine, params=(user_id,))
        goals = df.to_dict('records')
        
        return goals
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching goals: {str(e)}")

@router.get("/goals/{user_id}/{goal_id}", response_model=Goal)
async def get_goal(user_id: str, goal_id: str, db: Session = Depends(get_db)):
    """
    Get a specific goal
    """
    try:
        query = """
            SELECT * FROM financial_goals 
            WHERE user_id = %s AND id = %s
        """
        
        from apps.api.database import engine
        import pandas as pd
        
        df = pd.read_sql(query, engine, params=(user_id, goal_id))
        
        if df.empty:
            raise HTTPException(status_code=404, detail="Goal not found")
        
        return df.to_dict('records')[0]
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching goal: {str(e)}")

@router.delete("/goals/{user_id}/{goal_id}")
async def delete_goal(user_id: str, goal_id: str, db: Session = Depends(get_db)):
    """
    Delete a goal
    """
    try:
        query = """
            DELETE FROM financial_goals 
            WHERE user_id = %s AND id = %s
            RETURNING id
        """
        
        from apps.api.database import engine
        with engine.connect() as conn:
            result = conn.execute(query, (user_id, goal_id))
            conn.commit()
            
            if result.rowcount == 0:
                raise HTTPException(status_code=404, detail="Goal not found")
        
        return {"message": "Goal deleted successfully"}
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error deleting goal: {str(e)}")

