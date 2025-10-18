"""
Main Orchestrator Agent using LangGraph
"""
import os
import json
from typing import Dict, Any, List
from openai import OpenAI
from dotenv import load_dotenv
from services.orchestrator.agents import planner, analyzer, recommender, coach, explainer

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

# Load orchestrator prompt
def load_prompt():
    try:
        with open("prompts/system_orchestrator.md", "r", encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return "You are a banking assistant orchestrator."

ORCHESTRATOR_PROMPT = None

# Conversation memory (in-memory for now, would use database in production)
conversation_memory = {}

async def run_orchestrator(
    user_id: str,
    message: str,
    session_id: str,
    context: Dict[str, Any]
) -> Dict[str, Any]:
    """
    Main orchestrator that routes to appropriate agents
    """
    # Get conversation history
    if session_id not in conversation_memory:
        conversation_memory[session_id] = []
    
    history = conversation_memory[session_id]
    
    # Determine intent and route
    intent = await classify_intent(message, history)
    
    # Route to appropriate agent
    result = None
    
    if intent == "plan":
        # Extract goal data from message (simplified - would use better NLU)
        goal_data = context.get('goal_data', {
            'goal_name': 'Savings Goal',
            'target_amount': context.get('amount', 1000000),
            'current_amount': 0,
            'deadline': context.get('deadline', '2025-12-31'),
            'priority': 'medium'
        })
        result = await planner.plan_goal(user_id, goal_data)
        result['agent'] = 'planner'
    
    elif intent == "analyze":
        from services.orchestrator.tools import get_transactions
        transactions = get_transactions(user_id, limit=100)
        result = await analyzer.analyze_expenses(transactions)
        result['agent'] = 'analyzer'
    
    elif intent == "recommend":
        result = await recommender.recommend_products(
            user_id=user_id,
            goal=context.get('goal'),
            amount=context.get('amount'),
            risk_tolerance=context.get('risk_tolerance')
        )
        result['agent'] = 'recommender'
    
    elif intent == "coach":
        result = await coach.provide_coaching(user_id, message, context)
        result['agent'] = 'coach'
    
    elif intent == "explain":
        result = await explainer.explain_concept(message)
        result['agent'] = 'explainer'
    
    else:
        # General conversation
        result = await handle_general_conversation(user_id, message, history)
        result['agent'] = 'orchestrator'
    
    # Update conversation memory
    history.append({"role": "user", "content": message})
    history.append({"role": "assistant", "content": result.get('message', '')})
    
    # Keep last 20 messages
    conversation_memory[session_id] = history[-20:]
    
    return result

async def classify_intent(message: str, history: List[Dict]) -> str:
    """
    Classify user intent to route to appropriate agent
    """
    # Simple keyword-based classification (would use LLM classification in production)
    message_lower = message.lower()
    
    # Planner keywords
    if any(word in message_lower for word in ['goal', 'save', 'plan', 'target', 'achieve', 'deadline']):
        return "plan"
    
    # Analyzer keywords
    if any(word in message_lower for word in ['spend', 'expense', 'analyze', 'budget', 'category', 'breakdown']):
        return "analyze"
    
    # Recommender keywords
    if any(word in message_lower for word in ['product', 'recommend', 'investment', 'account', 'financing', 'sukuk', 'takaful']):
        return "recommend"
    
    # Coach keywords
    if any(word in message_lower for word in ['habit', 'stress', 'difficult', 'struggle', 'motivated', 'help me']):
        return "coach"
    
    # Explainer keywords
    if any(word in message_lower for word in ['what is', 'murabaha', 'musharaka', 'ijara', 'halal', 'haram', 'riba', 'shariah', 'explain']):
        return "explain"
    
    return "general"

async def handle_general_conversation(user_id: str, message: str, history: List[Dict]) -> Dict[str, Any]:
    """
    Handle general conversation that doesn't need specialized agent
    """
    global ORCHESTRATOR_PROMPT
    if ORCHESTRATOR_PROMPT is None:
        ORCHESTRATOR_PROMPT = load_prompt()
    
    messages = [
        {"role": "system", "content": ORCHESTRATOR_PROMPT}
    ]
    
    # Add history (last 10 messages)
    messages.extend(history[-10:])
    
    # Add current message
    messages.append({"role": "user", "content": message})
    
    client = get_client()
    response = client.chat.completions.create(
        model=LLM_MODEL,
        messages=messages,
        temperature=0.7
    )
    
    reply = response.choices[0].message.content
    
    return {
        "message": reply,
        "agent": "orchestrator",
        "data": None
    }

