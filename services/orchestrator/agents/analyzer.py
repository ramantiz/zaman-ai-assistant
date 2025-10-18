"""
Expense Analyzer Agent
"""
import os
import json
from typing import Dict, Any, List
from openai import OpenAI
from dotenv import load_dotenv
from services.orchestrator.tools import get_transactions, request_chart
from collections import defaultdict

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
        with open("prompts/agent_analyzer.md", "r", encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return "You are an expense analysis assistant."

ANALYZER_PROMPT = None

async def analyze_expenses(transactions: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Analyze expenses and generate insights
    """
    if not transactions:
        return {
            "summary": "No transactions found to analyze",
            "categories": {},
            "insights": [],
            "chart_data": None
        }
    
    # Categorize transactions
    categories = defaultdict(float)
    total = 0.0
    
    for txn in transactions:
        category = txn.get('category', 'Other')
        amount = abs(float(txn.get('amount', 0)))
        
        if txn.get('transaction_type') == 'expense':
            categories[category] += amount
            total += amount
    
    # Calculate percentages
    category_percentages = {
        cat: {"amount": amt, "percentage": (amt/total*100) if total > 0 else 0}
        for cat, amt in categories.items()
    }
    
    # Sort by amount
    sorted_categories = dict(sorted(category_percentages.items(), key=lambda x: x[1]['amount'], reverse=True))
    
    # Prepare context for LLM
    global ANALYZER_PROMPT
    if ANALYZER_PROMPT is None:
        ANALYZER_PROMPT = load_prompt()
    
    context = {
        "total_spending": total,
        "transaction_count": len(transactions),
        "categories": sorted_categories
    }
    
    messages = [
        {"role": "system", "content": ANALYZER_PROMPT},
        {"role": "user", "content": f"Analyze these expenses and provide insights:\n{json.dumps(context, indent=2, default=str)}"}
    ]
    
    client = get_client()
    response = client.chat.completions.create(
        model=LLM_MODEL,
        messages=messages,
        temperature=0.5
    )
    
    message = response.choices[0].message.content
    
    # Extract insights from message (simplified - would parse structured output in production)
    insights = [
        f"Total spending: {total:,.2f} KZT",
        f"Largest category: {list(sorted_categories.keys())[0] if sorted_categories else 'N/A'}",
        f"Number of transactions: {len(transactions)}"
    ]
    
    # Create chart data
    chart_data = request_chart(
        chart_type="pie",
        data={cat: data['amount'] for cat, data in sorted_categories.items()},
        title="Spending by Category"
    )
    
    return {
        "summary": message,
        "categories": {cat: data['amount'] for cat, data in sorted_categories.items()},
        "insights": insights,
        "chart_data": chart_data
    }

