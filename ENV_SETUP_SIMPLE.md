# 🚀 Simplified Environment Setup

## ✅ Your Configuration is Ready!

All code has been updated to work with your OpenAI API key directly. No complex configuration needed!

---

## 📝 Create Your .env File

**Copy this entire content and save it as `.env` in the project root:**

```env
# ========================================
# Zaman AI Banking Assistant
# SIMPLIFIED CONFIGURATION
# ========================================

# ========================================
# OPTION 1: Direct OpenAI API (ACTIVE)
# ========================================
# Your OpenAI API key
OPENAI_API_KEY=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

# ========================================
# OPTION 2: NeuralDeep Hub (FOR LATER)
# ========================================
# Uncomment these lines when you get NeuralDeep API access:
# NEURALDEEP_API_KEY=sk-xxxx
# NEURALDEEP_BASE_URL=https://openai-hub.neuraldeep.tech

# ========================================
# AI MODELS
# ========================================
LLM_MODEL=gpt-4o-mini
EMBED_MODEL=text-embedding-3-small

# ========================================
# DATABASE
# ========================================
# Update with your PostgreSQL settings
POSTGRES_URL=postgresql+psycopg2://postgres:zaman123@localhost:5432/zaman

# ========================================
# OPTIONAL SETTINGS
# ========================================
# Vector Database (only needed if you install ChromaDB)
VECTOR_PROVIDER=chroma
CHROMA_PATH=./data/chroma_db

# Application ports
API_PORT=8000
WEB_PORT=3000
ENVIRONMENT=development
```

---

## 🔄 How to Switch to NeuralDeep Later

When you get NeuralDeep API access, simply:

1. Comment out or remove the `OPENAI_API_KEY` line
2. Uncomment the `NEURALDEEP_API_KEY` and `NEURALDEEP_BASE_URL` lines
3. Add your NeuralDeep API key

The code automatically detects which configuration you're using!

---

## ✅ What Changed

All agent files now support both configurations:

```python
def get_client():
    # Support both direct OpenAI API and NeuralDeep Hub
    api_key = os.getenv("OPENAI_API_KEY") or os.getenv("NEURALDEEP_API_KEY")
    base_url = os.getenv("NEURALDEEP_BASE_URL")  # Optional
    
    if base_url:
        _client = OpenAI(api_key=api_key, base_url=base_url)
    else:
        _client = OpenAI(api_key=api_key)  # Direct OpenAI
```

**Files Updated:**
- ✅ `services/orchestrator/agents/planner.py`
- ✅ `services/orchestrator/agents/analyzer.py`
- ✅ `services/orchestrator/agents/recommender.py`
- ✅ `services/orchestrator/agents/coach.py`
- ✅ `services/orchestrator/agents/explainer.py`
- ✅ `services/orchestrator/agent.py`

---

## 🚀 Ready to Run!

Now just:

1. **Save the .env content** above to a file named `.env` in `C:\Users\User\Desktop\Hackathon\`

2. **Initialize database:**
   ```bash
   python db/init_db.py
   ```

3. **Start backend:**
   ```bash
   python -m uvicorn apps.api.main:app --reload
   ```

4. **Start frontend:**
   ```bash
   cd apps/web
   npm run dev
   ```

5. **Open:** http://localhost:3000

---

## 🎉 Benefits of This Approach

✅ **Simple** - Just paste your OpenAI API key  
✅ **Flexible** - Easy to switch to NeuralDeep later  
✅ **No complexity** - No custom base URLs needed now  
✅ **Backwards compatible** - Old configuration still works  

---

**You're all set! 🚀**

