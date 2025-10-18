"""
Financial Planner Agent
"""
import os
import json
from typing import Dict, Any
from openai import OpenAI
from dotenv import load_dotenv
from services.orchestrator.tools import get_user, get_transactions, create_goal, save_plan
from services.scoring.feasibility import calculate_feasibility
from datetime import date, datetime

load_dotenv()

# Lazy client initialization
_client = None

def get_client():
    global _client
    if _client is None:
        # Support both direct OpenAI API and NeuralDeep Hub
        api_key = os.getenv("OPENAI_API_KEY") or os.getenv("NEURALDEEP_API_KEY")
        base_url = os.getenv("NEURALDEEP_BASE_URL")  # Optional
        
        if base_url:
            _client = OpenAI(api_key=api_key, base_url=base_url)
        else:
            _client = OpenAI(api_key=api_key)
    return _client

LLM_MODEL = os.getenv("LLM_MODEL", "gpt-4o-mini")

# Load prompt
def load_prompt():
    try:
        with open("prompts/agent_planner.md", "r", encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return "You are a financial planning assistant."

PLANNER_PROMPT = None

async def plan_goal(user_id: str, goal_data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Create financial goal plan with feasibility analysis
    """
    # Get user data
    user = get_user(user_id)
    
    # Get recent transactions to estimate expenses
    transactions = get_transactions(user_id, limit=100)
    
    # Calculate average monthly expenses
    total_expenses = sum(abs(float(t.get('amount', 0))) for t in transactions if t.get('transaction_type') == 'expense')
    monthly_expenses = total_expenses / 3  # Approximate 3 months
    
    # Extract goal parameters
    target_amount = float(goal_data.get('target_amount', 0))
    current_amount = float(goal_data.get('current_amount', 0))
    deadline = goal_data.get('deadline')
    
    if isinstance(deadline, str):
        deadline = datetime.strptime(deadline, "%Y-%m-%d").date()
    
    monthly_income = float(user.get('monthly_income', 0))
    risk_tolerance = user.get('risk_tolerance', 'moderate')
    
    # Calculate feasibility
    feasibility = calculate_feasibility(
        target_amount=target_amount,
        current_amount=current_amount,
        monthly_income=monthly_income,
        monthly_expenses=monthly_expenses,
        deadline=deadline,
        risk_tolerance=risk_tolerance
    )
    
    # Generate natural language plan with LLM
    global PLANNER_PROMPT
    if PLANNER_PROMPT is None:
        PLANNER_PROMPT = load_prompt()
    
    context = {
        "user_income": monthly_income,
        "monthly_expenses": monthly_expenses,
        "goal": goal_data,
        "feasibility": feasibility
    }
    
    messages = [
        {"role": "system", "content": PLANNER_PROMPT},
        {"role": "user", "content": f"Create a financial plan for this goal:\n{json.dumps(context, indent=2, default=str)}"}
    ]
    
    client = get_client()
    response = client.chat.completions.create(
        model=LLM_MODEL,
        messages=messages,
        temperature=0.3
    )
    
    message = response.choices[0].message.content
    
    # Create goal in database
    goal_record = create_goal(
        user_id=user_id,
        goal_name=goal_data['goal_name'],
        target_amount=target_amount,
        deadline=deadline,
        category=goal_data.get('category'),
        priority=goal_data.get('priority', 'medium')
    )
    
    # Save plan
    plan_record = save_plan(
        user_id=user_id,
        goal_id=str(goal_record['id']),
        plan_name=f"Plan for {goal_data['goal_name']}",
        plan_data=feasibility,
        monthly_allocation=feasibility['required_monthly_savings'],
        duration_months=feasibility['months_remaining'],
        success_probability=feasibility['feasibility_score']
    )
    
    return {
        "message": message,
        "goal": goal_record,
        "plan": feasibility,
        "recommendations": feasibility['recommendations']
    }

