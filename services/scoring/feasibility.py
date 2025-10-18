"""
Financial goal feasibility calculation
Deterministic math for goal planning
"""
from typing import Dict, Any
from datetime import date, datetime
from dateutil.relativedelta import relativedelta

def calculate_feasibility(
    target_amount: float,
    current_amount: float,
    monthly_income: float,
    monthly_expenses: float,
    deadline: date,
    risk_tolerance: str = "moderate"
) -> Dict[str, Any]:
    """
    Calculate financial goal feasibility
    
    Args:
        target_amount: Goal target in KZT
        current_amount: Current savings towards goal
        monthly_income: User's monthly income
        monthly_expenses: User's average monthly expenses
        deadline: Goal deadline
        risk_tolerance: User's risk tolerance (conservative, moderate, aggressive)
    
    Returns:
        Feasibility analysis with score and recommendations
    """
    # Calculate remaining amount
    remaining_amount = target_amount - current_amount
    
    # Calculate disposable income
    disposable_income = monthly_income - monthly_expenses
    
    # Calculate months until deadline
    today = date.today()
    months_remaining = (deadline.year - today.year) * 12 + (deadline.month - today.month)
    
    if months_remaining <= 0:
        months_remaining = 1
    
    # Calculate required monthly savings
    required_monthly = remaining_amount / months_remaining
    
    # Calculate feasibility score
    if disposable_income <= 0:
        feasibility_score = 0.0
        status = "not_feasible"
    else:
        # Percentage of disposable income needed
        percentage_needed = (required_monthly / disposable_income) * 100
        
        # Score based on percentage
        if percentage_needed <= 30:
            feasibility_score = 95.0
            status = "highly_feasible"
        elif percentage_needed <= 50:
            feasibility_score = 80.0
            status = "feasible"
        elif percentage_needed <= 70:
            feasibility_score = 60.0
            status = "challenging"
        elif percentage_needed <= 100:
            feasibility_score = 40.0
            status = "difficult"
        else:
            feasibility_score = 20.0
            status = "not_feasible"
    
    # Calculate with investment returns (based on risk tolerance)
    return_rates = {
        "conservative": 0.05,  # 5% annual return
        "moderate": 0.08,      # 8% annual return
        "aggressive": 0.12     # 12% annual return
    }
    
    annual_return = return_rates.get(risk_tolerance, 0.08)
    monthly_return = annual_return / 12
    
    # Calculate future value with compound interest
    # FV = PV * (1 + r)^n + PMT * [((1 + r)^n - 1) / r]
    future_value_current = current_amount * ((1 + monthly_return) ** months_remaining)
    future_value_payments = required_monthly * (((1 + monthly_return) ** months_remaining - 1) / monthly_return)
    projected_total = future_value_current + future_value_payments
    
    # Recommendations
    recommendations = []
    
    if status == "not_feasible":
        recommendations.append("Consider extending the deadline or reducing the target amount")
        recommendations.append("Look for ways to increase income or reduce expenses")
    elif status == "difficult":
        recommendations.append("This goal will require significant financial discipline")
        recommendations.append("Consider a longer timeline to make it more achievable")
    elif status == "challenging":
        recommendations.append("Focus on reducing non-essential expenses")
        recommendations.append("Look for investment opportunities to grow your savings")
    else:
        recommendations.append("This goal is achievable with consistent savings")
        recommendations.append("Consider automating your savings to stay on track")
    
    # Add investment recommendation
    if risk_tolerance != "aggressive" and percentage_needed > 50:
        recommendations.append(f"Consider a {annual_return*100:.1f}% annual return investment to reach your goal")
    
    return {
        "feasibility_score": round(feasibility_score, 2),
        "status": status,
        "remaining_amount": remaining_amount,
        "months_remaining": months_remaining,
        "required_monthly_savings": round(required_monthly, 2),
        "disposable_income": round(disposable_income, 2),
        "percentage_of_income": round(percentage_needed, 2),
        "projected_total_with_investment": round(projected_total, 2),
        "expected_shortfall": round(max(0, target_amount - projected_total), 2),
        "recommendations": recommendations
    }

def calculate_monthly_allocation(
    goals: list,
    total_monthly_savings: float
) -> Dict[str, Any]:
    """
    Allocate monthly savings across multiple goals
    
    Args:
        goals: List of goal dictionaries with priority and target_amount
        total_monthly_savings: Total available for savings
    
    Returns:
        Allocation plan
    """
    # Priority weights
    priority_weights = {
        "high": 3,
        "medium": 2,
        "low": 1
    }
    
    # Calculate total weight
    total_weight = sum(priority_weights.get(g.get('priority', 'medium'), 2) for g in goals)
    
    # Allocate based on weights
    allocations = []
    for goal in goals:
        weight = priority_weights.get(goal.get('priority', 'medium'), 2)
        allocation = (weight / total_weight) * total_monthly_savings
        
        allocations.append({
            "goal_id": goal.get('id'),
            "goal_name": goal.get('goal_name'),
            "allocation": round(allocation, 2),
            "percentage": round((allocation / total_monthly_savings) * 100, 2)
        })
    
    return {
        "total_monthly_savings": total_monthly_savings,
        "allocations": allocations
    }

