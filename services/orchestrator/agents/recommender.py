"""
Islamic Product Recommender Agent
"""
import os
import json
from typing import Dict, Any, List, Optional
from openai import OpenAI
from dotenv import load_dotenv
from services.orchestrator.tools import get_user, rag_retrieve
from services.rag.retriever import retrieve_products, hybrid_search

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
        with open("prompts/agent_recommender.md", "r", encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return "You are an Islamic banking product recommendation assistant."

RECOMMENDER_PROMPT = None

async def recommend_products(
    user_id: str,
    goal: Optional[str] = None,
    amount: Optional[float] = None,
    risk_tolerance: Optional[str] = None
) -> Dict[str, Any]:
    """
    Recommend Islamic banking products
    """
    # Get user context
    user = get_user(user_id)
    user_risk = risk_tolerance or user.get('risk_tolerance', 'moderate')
    user_income = user.get('monthly_income', 0)
    
    # Build search query
    query_parts = []
    if goal:
        query_parts.append(f"goal: {goal}")
    if amount:
        query_parts.append(f"amount: {amount} KZT")
    query_parts.append(f"risk tolerance: {user_risk}")
    
    search_query = " ".join(query_parts)
    
    # Retrieve products using RAG
    retrieved_products = retrieve_products(search_query, top_k=5)
    
    # Prepare context for LLM
    global RECOMMENDER_PROMPT
    if RECOMMENDER_PROMPT is None:
        RECOMMENDER_PROMPT = load_prompt()
    
    context = {
        "user_risk_tolerance": user_risk,
        "user_monthly_income": user_income,
        "goal": goal,
        "amount": amount,
        "retrieved_products": retrieved_products
    }
    
    messages = [
        {"role": "system", "content": RECOMMENDER_PROMPT},
        {"role": "user", "content": f"Recommend Islamic banking products for:\n{json.dumps(context, indent=2, default=str)}"}
    ]
    
    client = get_client()
    response = client.chat.completions.create(
        model=LLM_MODEL,
        messages=messages,
        temperature=0.4
    )
    
    message = response.choices[0].message.content
    
    # Format products (simplified - would parse structured LLM output in production)
    products = []
    for i, prod in enumerate(retrieved_products[:3]):
        metadata = prod.get('metadata', {})
        products.append({
            "product_name": metadata.get('product_name', 'Unknown Product'),
            "product_type": metadata.get('product_type', 'investment'),
            "bank_name": metadata.get('bank_name', 'Zaman Bank'),
            "description": prod.get('content', '')[:200],
            "profit_rate": metadata.get('profit_rate'),
            "risk_level": metadata.get('risk_level', 'medium'),
            "reasoning": f"Matches your {user_risk} risk tolerance and financial goals",
            "match_score": 90 - (i * 10)  # Simple scoring
        })
    
    return {
        "message": message,
        "products": products
    }

