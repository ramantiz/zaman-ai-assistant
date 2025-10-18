"""
Financial Habit Coach Agent
"""
import os
import json
from typing import Dict, Any
from openai import OpenAI
from dotenv import load_dotenv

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
        with open("prompts/agent_coach.md", "r", encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return "You are a financial coaching assistant."

COACH_PROMPT = None

async def provide_coaching(user_id: str, issue: str, context: Dict[str, Any] = None) -> Dict[str, Any]:
    """
    Provide financial habit coaching and stress management
    """
    global COACH_PROMPT
    if COACH_PROMPT is None:
        COACH_PROMPT = load_prompt()
    
    messages = [
        {"role": "system", "content": COACH_PROMPT},
        {"role": "user", "content": f"User's concern: {issue}\n\nContext: {json.dumps(context or {}, indent=2, default=str)}"}
    ]
    
    client = get_client()
    response = client.chat.completions.create(
        model=LLM_MODEL,
        messages=messages,
        temperature=0.7
    )
    
    message = response.choices[0].message.content
    
    return {
        "message": message,
        "agent": "coach",
        "strategies": [
            "Start with small, achievable steps",
            "Track progress without judgment",
            "Celebrate small wins"
        ],
        "islamic_wisdom": "Prophet Muhammad (PBUH) said: 'The best of matters are those that are moderate.'"
    }

