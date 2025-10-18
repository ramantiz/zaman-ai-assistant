"""
Tools for LangGraph agents to interact with database and external services
"""
import os
import pandas as pd
from datetime import datetime, date
from typing import List, Dict, Any, Optional
from apps.api.database import engine
from dotenv import load_dotenv

load_dotenv()

def get_user(user_id: str) -> Dict[str, Any]:
    """
    Get user information from database
    
    Args:
        user_id: User UUID
    
    Returns:
        User data as dictionary
    """
    query = "SELECT * FROM users WHERE id = %s"
    df = pd.read_sql(query, engine, params=(user_id,))
    
    if df.empty:
        return {"error": "User not found"}
    
    return df.to_dict('records')[0]

def get_transactions(
    user_id: str,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    category: Optional[str] = None,
    limit: int = 1000
) -> List[Dict[str, Any]]:
    """
    Get user transactions with optional filters
    
    Args:
        user_id: User UUID
        start_date: Filter transactions from this date
        end_date: Filter transactions until this date
        category: Filter by category
        limit: Maximum number of transactions
    
    Returns:
        List of transaction dictionaries
    """
    query = "SELECT * FROM transactions WHERE user_id = %s"
    params = [user_id]
    
    if start_date:
        query += " AND transaction_date >= %s"
        params.append(start_date)
    
    if end_date:
        query += " AND transaction_date <= %s"
        params.append(end_date)
    
    if category:
        query += " AND category = %s"
        params.append(category)
    
    query += " ORDER BY transaction_date DESC LIMIT %s"
    params.append(limit)
    
    df = pd.read_sql(query, engine, params=tuple(params))
    return df.to_dict('records')

def import_csv(user_id: str, csv_content: str) -> Dict[str, Any]:
    """
    Import transactions from CSV content
    
    Args:
        user_id: User UUID
        csv_content: CSV string content
    
    Returns:
        Import result with count
    """
    import io
    
    # Parse CSV
    df = pd.read_csv(io.StringIO(csv_content))
    
    # Required columns: date, amount, category, description
    required_cols = ['date', 'amount', 'category']
    if not all(col in df.columns for col in required_cols):
        return {"error": "CSV missing required columns: date, amount, category"}
    
    # Insert transactions
    count = 0
    with engine.connect() as conn:
        for _, row in df.iterrows():
            query = """
                INSERT INTO transactions 
                (user_id, amount, category, description, transaction_date, transaction_type)
                VALUES (%s, %s, %s, %s, %s, %s)
            """
            
            conn.execute(
                query,
                (
                    user_id,
                    row['amount'],
                    row['category'],
                    row.get('description', ''),
                    pd.to_datetime(row['date']).date(),
                    'expense' if row['amount'] < 0 else 'income'
                )
            )
            count += 1
        
        conn.commit()
    
    return {"count": count, "message": f"Imported {count} transactions"}

def get_products(
    product_type: Optional[str] = None,
    risk_level: Optional[str] = None,
    min_amount: Optional[float] = None,
    max_amount: Optional[float] = None
) -> List[Dict[str, Any]]:
    """
    Get Islamic banking products with filters
    
    Args:
        product_type: Filter by product type (savings, investment, financing, etc.)
        risk_level: Filter by risk level
        min_amount: User's minimum investment amount
        max_amount: User's maximum investment amount
    
    Returns:
        List of product dictionaries
    """
    query = "SELECT * FROM product_index WHERE is_halal = TRUE"
    params = []
    
    if product_type:
        query += " AND product_type = %s"
        params.append(product_type)
    
    if risk_level:
        query += " AND risk_level = %s"
        params.append(risk_level)
    
    if min_amount:
        query += " AND min_amount <= %s"
        params.append(min_amount)
    
    if max_amount and min_amount:
        query += " AND min_amount >= %s"
        params.append(min_amount * 0.5)  # Some flexibility
    
    query += " ORDER BY profit_rate DESC"
    
    df = pd.read_sql(query, engine, params=tuple(params) if params else None)
    return df.to_dict('records')

def create_goal(
    user_id: str,
    goal_name: str,
    target_amount: float,
    deadline: Optional[date] = None,
    category: Optional[str] = None,
    priority: str = "medium"
) -> Dict[str, Any]:
    """
    Create a new financial goal
    
    Args:
        user_id: User UUID
        goal_name: Name of the goal
        target_amount: Target amount in KZT
        deadline: Goal deadline
        category: Goal category
        priority: Priority (low, medium, high)
    
    Returns:
        Created goal data
    """
    query = """
        INSERT INTO financial_goals 
        (user_id, goal_name, target_amount, deadline, category, priority, status)
        VALUES (:user_id, :goal_name, :target_amount, :deadline, :category, :priority, 'active')
        RETURNING *
    """
    
    with engine.connect() as conn:
        from sqlalchemy import text
        result = conn.execute(text(query), {
            'user_id': user_id,
            'goal_name': goal_name,
            'target_amount': target_amount,
            'deadline': deadline,
            'category': category,
            'priority': priority
        })
        conn.commit()
        row = result.fetchone()
    
    return dict(row._mapping) if hasattr(row, '_mapping') else dict(row)

def save_plan(
    user_id: str,
    goal_id: str,
    plan_name: str,
    plan_data: Dict[str, Any],
    monthly_allocation: float,
    duration_months: int,
    success_probability: float
) -> Dict[str, Any]:
    """
    Save a financial plan
    
    Args:
        user_id: User UUID
        goal_id: Associated goal UUID
        plan_name: Name of the plan
        plan_data: Plan details as JSON
        monthly_allocation: Monthly savings/investment amount
        duration_months: Plan duration
        success_probability: Feasibility score (0-100)
    
    Returns:
        Created plan data
    """
    import json
    
    query = """
        INSERT INTO plans 
        (user_id, goal_id, plan_name, plan_data, monthly_allocation, duration_months, success_probability)
        VALUES (:user_id, :goal_id, :plan_name, :plan_data, :monthly_allocation, :duration_months, :success_probability)
        RETURNING *
    """
    
    with engine.connect() as conn:
        from sqlalchemy import text
        result = conn.execute(text(query), {
            'user_id': user_id,
            'goal_id': goal_id,
            'plan_name': plan_name,
            'plan_data': json.dumps(plan_data),
            'monthly_allocation': monthly_allocation,
            'duration_months': duration_months,
            'success_probability': success_probability
        })
        conn.commit()
        row = result.fetchone()
    
    return dict(row._mapping) if hasattr(row, '_mapping') else dict(row)

def request_chart(
    chart_type: str,
    data: Dict[str, Any],
    title: str,
    options: Optional[Dict[str, Any]] = None
) -> Dict[str, Any]:
    """
    Request a chart visualization
    
    Args:
        chart_type: Type of chart (bar, line, pie, etc.)
        data: Chart data
        title: Chart title
        options: Additional chart options
    
    Returns:
        Chart configuration for frontend
    """
    return {
        "type": chart_type,
        "title": title,
        "data": data,
        "options": options or {}
    }

def rag_retrieve(query: str, top_k: int = 5) -> List[Dict[str, Any]]:
    """
    Retrieve relevant documents from RAG system
    
    Args:
        query: Search query
        top_k: Number of results to return
    
    Returns:
        List of relevant documents with metadata
    """
    from services.rag.retriever import retrieve_documents
    
    return retrieve_documents(query, top_k)

# Tool registry for LangGraph
TOOL_REGISTRY = {
    "get_user": get_user,
    "get_transactions": get_transactions,
    "import_csv": import_csv,
    "get_products": get_products,
    "create_goal": create_goal,
    "save_plan": save_plan,
    "request_chart": request_chart,
    "rag_retrieve": rag_retrieve
}

