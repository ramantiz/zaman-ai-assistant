"""
Islamic Banking Explainer Agent
"""
import os
import json
from typing import Dict, Any
from openai import OpenAI
from dotenv import load_dotenv
from services.rag.retriever import retrieve_glossary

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
        with open("prompts/agent_islamic_explainer.md", "r", encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return "You are an Islamic banking education assistant."

EXPLAINER_PROMPT = None

async def explain_concept(query: str) -> Dict[str, Any]:
    """
    Explain Islamic banking concepts and terminology
    """
    # Retrieve from glossary
    glossary_entries = retrieve_glossary(query, top_k=3)
    
    # Prepare context
    global EXPLAINER_PROMPT
    if EXPLAINER_PROMPT is None:
        EXPLAINER_PROMPT = load_prompt()
    
    context = {
        "query": query,
        "glossary_entries": glossary_entries
    }
    
    messages = [
        {"role": "system", "content": EXPLAINER_PROMPT},
        {"role": "user", "content": f"Explain: {query}\n\nRetrieved information:\n{json.dumps(glossary_entries, indent=2, default=str)}"}
    ]
    
    client = get_client()
    response = client.chat.completions.create(
        model=LLM_MODEL,
        messages=messages,
        temperature=0.5
    )
    
    message = response.choices[0].message.content
    
    return {
        "message": message,
        "agent": "explainer",
        "sources": glossary_entries
    }

