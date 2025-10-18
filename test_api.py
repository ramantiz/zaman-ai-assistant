"""
Test script to diagnose API issues
"""
import sys

print("=== Testing API Dependencies ===\n")

# Test 1: Basic imports
print("1. Testing basic imports...")
try:
    from fastapi import FastAPI
    from pydantic import BaseModel
    print("   [OK] FastAPI and Pydantic work")
except ImportError as e:
    print(f"   [ERROR] {e}")
    sys.exit(1)

# Test 2: Environment loading
print("\n2. Testing environment loading...")
try:
    from dotenv import load_dotenv
    import os
    load_dotenv()
    print("   [OK] dotenv works")
    
    # Check both OpenAI and NeuralDeep API keys
    openai_key = os.getenv('OPENAI_API_KEY', 'NOT_SET')
    neuraldeep_key = os.getenv('NEURALDEEP_API_KEY', 'NOT_SET')
    
    if openai_key != 'NOT_SET':
        print(f"   OpenAI API Key: SET (direct)")
    elif neuraldeep_key != 'NOT_SET':
        print(f"   NeuralDeep API Key: SET (hub)")
    else:
        print(f"   API Key: NOT SET")
    
    postgres_url = os.getenv('POSTGRES_URL', 'NOT_SET')
    print(f"   PostgreSQL: {'SET' if postgres_url != 'NOT_SET' else 'NOT SET'}")
except Exception as e:
    print(f"   [ERROR] {e}")

# Test 3: Database imports
print("\n3. Testing database imports...")
try:
    from apps.api.database import engine, get_db
    print("   [OK] Database module works")
except ImportError as e:
    print(f"   [ERROR] Import error: {e}")
except Exception as e:
    print(f"   [WARN] Import OK but connection issue: {e}")

# Test 4: Models
print("\n4. Testing models...")
try:
    from apps.api.models import ChatRequest, ChatResponse
    print("   [OK] Models work")
except ImportError as e:
    print(f"   [ERROR] {e}")

# Test 5: Routes
print("\n5. Testing routes...")
try:
    from apps.api.routes import chat
    print("   [OK] Chat route works")
except ImportError as e:
    print(f"   [ERROR] Chat route error: {e}")

try:
    from apps.api.routes import analyze
    print("   [OK] Analyze route works")
except ImportError as e:
    print(f"   [ERROR] Analyze route error: {e}")

# Test 6: Orchestrator
print("\n6. Testing orchestrator...")
try:
    from services.orchestrator.tools import get_user
    print("   [OK] Tools module works")
except ImportError as e:
    print(f"   [ERROR] Tools error: {e}")

try:
    from services.orchestrator.agent import run_orchestrator
    print("   [OK] Agent module works")
except ImportError as e:
    print(f"   [ERROR] Agent error: {e}")

# Test 7: RAG (might fail without ChromaDB)
print("\n7. Testing RAG service...")
try:
    from services.rag.retriever import retrieve_documents
    print("   [OK] RAG retriever works")
except ImportError as e:
    print(f"   [WARN] RAG error (expected if ChromaDB not installed): {e}")

# Test 8: Scoring
print("\n8. Testing scoring module...")
try:
    from services.scoring.feasibility import calculate_feasibility
    print("   [OK] Scoring module works")
except ImportError as e:
    print(f"   [ERROR] Scoring error: {e}")

# Test 9: LangChain/LangGraph
print("\n9. Testing AI libraries...")
try:
    from langchain_core.messages import HumanMessage
    print("   [OK] LangChain works")
except ImportError as e:
    print(f"   [WARN] LangChain: {e}")

try:
    from langgraph.graph import StateGraph
    print("   [OK] LangGraph works")
except ImportError as e:
    print(f"   [WARN] LangGraph: {e}")

try:
    from langchain_openai import ChatOpenAI
    print("   [OK] LangChain-OpenAI works")
except ImportError as e:
    print(f"   [ERROR] LangChain-OpenAI: {e}")

# Test 10: OpenAI
print("\n10. Testing OpenAI client...")
try:
    from openai import OpenAI
    print("   [OK] OpenAI library works")
except ImportError as e:
    print(f"   [ERROR] OpenAI: {e}")

print("\n=== Test Complete ===")
print("\nTo start the API, run:")
print("  python -m uvicorn apps.api.main:app --reload")
