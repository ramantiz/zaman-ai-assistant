# 🚀 Quick Start Guide - Zaman AI Banking Assistant

**HackNU 2025 Submission**

This guide will get you up and running with the Zaman AI Banking Assistant in minutes.

## 📋 Prerequisites

Before you begin, ensure you have:

- **Python 3.11+** - [Download](https://www.python.org/downloads/)
- **Node.js 20+** - [Download](https://nodejs.org/)
- **PostgreSQL 15+** - [Download](https://www.postgresql.org/download/)
- **Poetry** - Python dependency manager (auto-installed by setup script)

### API Keys Required

You'll need an API key from:
- **NeuralDeep OpenAI Hub** - [https://openai-hub.neuraldeep.tech](https://openai-hub.neuraldeep.tech)

---

## 🎯 One-Click Setup

The easiest way to get started:

```bash
# Make setup script executable
chmod +x setup.sh

# Run setup
./setup.sh
```

The setup script automatically:
1. ✅ Verifies prerequisites
2. 📦 Installs Python & Node.js dependencies
3. 🗄️ Creates and seeds PostgreSQL database
4. 🧠 Generates vector embeddings for RAG
5. 🔍 Validates the installation

**Setup time:** ~5-10 minutes (depending on internet speed)

---

## 🛠️ Manual Setup

If you prefer manual setup or troubleshooting:

### Step 1: Configure Environment

Create `.env` from template:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
# Required
NEURALDEEP_API_KEY=sk-your-actual-key-here
NEURALDEEP_BASE_URL=https://openai-hub.neuraldeep.tech
POSTGRES_URL=postgresql+psycopg2://username:password@localhost:5432/zaman

# Optional (defaults work fine)
EMBED_MODEL=text-embedding-3-small
LLM_MODEL=gpt-4o-mini
VECTOR_PROVIDER=chroma
CHROMA_PATH=./data/chroma_db
```

### Step 2: Install Python Dependencies

```bash
# Install poetry if not already installed
curl -sSL https://install.python-poetry.org | python3 -

# Install project dependencies
poetry install
```

### Step 3: Install Node.js Dependencies

```bash
cd apps/web
npm install
cd ../..
```

### Step 4: Initialize Database

```bash
# Creates schema, tables, and seed data
poetry run python db/init_db.py
```

**What this creates:**
- All database tables (users, goals, transactions, products, etc.)
- Demo user account (ID: `00000000-0000-0000-0000-000000000001`)
- Sample Islamic banking products (5 products)

### Step 5: Generate Embeddings

```bash
# Creates vector embeddings for RAG
poetry run python services/rag/embed.py
```

**What this creates:**
- Product embeddings in Chroma vector DB
- Islamic glossary embeddings (20 terms)

### Step 6: Start the Services

Open **two terminal windows**:

**Terminal 1 - Backend (FastAPI):**
```bash
poetry run dev
# Server starts at http://localhost:8000
```

**Terminal 2 - Frontend (Next.js):**
```bash
cd apps/web
npm run dev
# Server starts at http://localhost:3000
```

---

## 🌐 Accessing the Application

Once both services are running:

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:3000 | Main chat & dashboard UI |
| **Backend API** | http://localhost:8000 | REST API endpoints |
| **API Documentation** | http://localhost:8000/docs | Interactive Swagger docs |
| **Health Check** | http://localhost:8000/health | Service status |

---

## 👤 Demo User Account

Pre-configured demo user for testing:

```
User ID:       00000000-0000-0000-0000-000000000001
Username:      demo_user
Email:         demo@zamanbank.kz
Monthly Income: 500,000 KZT
Risk Tolerance: moderate
```

---

## 🎮 Test the Features

### 1. 💬 Chat Interface

Open http://localhost:3000 and try these prompts:

**Financial Planning:**
```
"I want to save 2 million KZT in 12 months"
"Help me create a plan to buy a car worth 5M KZT in 2 years"
"Can I afford to save 150,000 KZT per month?"
```

**Expense Analysis:**
```
"Analyze my spending patterns"
"Show me my spending breakdown"
"Where am I spending the most money?"
```

**Islamic Product Recommendations:**
```
"I want to invest 1 million KZT with moderate risk"
"What Islamic banking products do you recommend for savings?"
"Show me Shariah-compliant investment options"
```

**Islamic Finance Education:**
```
"What is Murabaha?"
"Explain the difference between Musharaka and Mudaraba"
"Is it halal to invest in stocks?"
"What does riba mean?"
```

**Financial Coaching:**
```
"I'm stressed about my finances"
"I keep overspending on entertainment"
"How can I build better saving habits?"
"Help me stay motivated with my goals"
```

### 2. 📊 Dashboard

Click the "Dashboard" tab to see:

- **Overview Cards**: Total goals, active goals, target amounts
- **Spending Chart**: Pie chart of expenses by category
- **Goals Progress**: Bar chart showing goal completion
- **Goal List**: Detailed progress for each financial goal

### 3. 🎙️ Voice Input (Future)

Voice transcription endpoint ready at `/api/voice_transcribe` for Whisper-1 integration.

---

## 🔌 API Examples

### Chat Endpoint

```bash
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "00000000-0000-0000-0000-000000000001",
    "message": "I want to save 1 million KZT",
    "session_id": "test-session-123"
  }'
```

### Create Financial Goal

```bash
curl -X POST http://localhost:8000/api/goals \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "00000000-0000-0000-0000-000000000001",
    "goal_name": "Emergency Fund",
    "target_amount": 1000000,
    "deadline": "2025-12-31",
    "priority": "high",
    "category": "savings"
  }'
```

### Get User Goals

```bash
curl http://localhost:8000/api/goals/00000000-0000-0000-0000-000000000001
```

### Analyze Expenses

```bash
curl -X POST http://localhost:8000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "00000000-0000-0000-0000-000000000001",
    "start_date": "2024-01-01",
    "end_date": "2024-12-31"
  }'
```

### Get Product Recommendations

```bash
curl -X POST http://localhost:8000/api/recommend \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "00000000-0000-0000-0000-000000000001",
    "goal": "long-term investment",
    "amount": 1000000,
    "risk_tolerance": "moderate"
  }'
```

---

## 🤖 Understanding the Agents

The system uses 6 specialized AI agents:

### 1. **Orchestrator** (Router)
- Routes user requests to appropriate agents
- Maintains conversation context
- Handles general queries

### 2. **Planner** (Financial Planning)
- Creates savings plans with feasibility analysis
- Calculates monthly requirements
- Suggests investment strategies
- Returns deterministic math (no hallucinations)

### 3. **Analyzer** (Expense Analysis)
- Categorizes transactions
- Identifies spending patterns
- Generates insights and recommendations
- Creates visualizations

### 4. **Recommender** (Product Matching)
- Uses RAG to find Islamic banking products
- Matches products to user needs
- Explains Shariah compliance
- Only recommends halal products

### 5. **Coach** (Behavioral Support)
- Helps build financial habits
- Provides stress management strategies
- Offers motivation and encouragement
- Integrates Islamic wisdom

### 6. **Explainer** (Islamic Finance Education)
- Explains Islamic banking terms
- Defines halal vs haram
- Retrieves from glossary database
- Educational and factual

---

## 📁 Project Structure

```
zaman-assistant/
├── apps/
│   ├── api/              # FastAPI backend
│   │   ├── main.py       # Main app & routes
│   │   ├── models.py     # Pydantic models
│   │   ├── database.py   # DB connection
│   │   └── routes/       # API endpoints
│   └── web/              # Next.js frontend
│       ├── app/          # Pages & layouts
│       └── components/   # React components
├── services/
│   ├── orchestrator/     # LangGraph agents
│   │   ├── agent.py      # Main orchestrator
│   │   ├── tools.py      # Database tools
│   │   └── agents/       # Specialized agents
│   ├── rag/              # RAG retrieval
│   │   ├── retriever.py  # Vector search
│   │   └── embed.py      # Embedding generation
│   └── scoring/          # Feasibility math
│       └── feasibility.py
├── db/
│   ├── schema.sql        # Database schema
│   └── init_db.py        # DB initialization
├── prompts/              # Agent prompt templates
├── data/                 # Data files & vectors
│   ├── islamic_glossary.json
│   └── chroma_db/        # Vector database
├── pyproject.toml        # Python dependencies
├── package.json          # Node.js dependencies
└── setup.sh              # Setup script
```

---

## 🐛 Troubleshooting

### Database Connection Issues

```bash
# Check PostgreSQL is running
sudo systemctl status postgresql  # Linux
brew services list                # macOS

# Test connection
psql -U your_user -d zaman

# Verify .env POSTGRES_URL format:
# postgresql+psycopg2://user:password@host:port/database
```

### Embedding Generation Fails

```bash
# Verify API key
echo $NEURALDEEP_API_KEY

# Test API connection
curl https://openai-hub.neuraldeep.tech/v1/models \
  -H "Authorization: Bearer $NEURALDEEP_API_KEY"

# Re-run embedding script
poetry run python services/rag/embed.py
```

### Frontend Can't Connect to Backend

```bash
# Verify backend is running
curl http://localhost:8000/health

# Check CORS settings in apps/api/main.py
# Should allow http://localhost:3000

# Restart both services
```

### Import Errors

```bash
# Clear and reinstall
rm -rf .venv
poetry install

cd apps/web
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use

```bash
# Backend (8000)
lsof -ti:8000 | xargs kill -9

# Frontend (3000)
lsof -ti:3000 | xargs kill -9
```

---

## 🔄 Development Workflow

### Hot Reload Enabled

Both services auto-reload on code changes:
- **Backend**: Uvicorn watches `apps/api/`
- **Frontend**: Next.js watches `apps/web/`

### Database Reset

To reset database to initial state:

```bash
# Drop database
psql -c "DROP DATABASE zaman;"

# Recreate
poetry run python db/init_db.py
```

### Re-generate Embeddings

After updating products or glossary:

```bash
poetry run python services/rag/embed.py
```

### Add Transactions

Create test transactions:

```bash
curl -X POST http://localhost:8000/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "00000000-0000-0000-0000-000000000001",
    "amount": -15000,
    "category": "Food",
    "description": "Groceries",
    "transaction_date": "2024-10-15",
    "transaction_type": "expense"
  }'
```

---

## 🚀 Production Deployment

### Environment Variables for Production

```env
ENVIRONMENT=production
API_PORT=8000
WEB_PORT=3000

# Use production database
POSTGRES_URL=postgresql://user:pass@prod-db:5432/zaman

# Secure API keys
NEURALDEEP_API_KEY=sk-prod-key-here
```

### Docker Deployment

```bash
# Build
docker-compose build

# Run
docker-compose up -d

# View logs
docker-compose logs -f
```

### Railway / Render

1. Push to GitHub
2. Connect repository to Railway/Render
3. Set environment variables
4. Deploy backend and frontend separately
5. Update frontend API URL

---

## 📚 Additional Resources

- **ARCHITECTURE.md** - System design and agent flow
- **README.md** - Project overview and features
- **Prompts/** - Agent system prompts for customization
- **API Docs** - http://localhost:8000/docs (when running)

---

## 🆘 Getting Help

If you encounter issues:

1. Check this QUICKSTART.md
2. Review ARCHITECTURE.md for system design
3. Check logs in terminal
4. Verify .env configuration
5. Ensure all prerequisites installed

---

## 🎯 Next Steps

After successful setup:

1. ✅ Explore the chat interface
2. ✅ Test all 5 agent types
3. ✅ Create financial goals
4. ✅ Add transactions (or import CSV)
5. ✅ Analyze spending patterns
6. ✅ Get product recommendations
7. ✅ Learn Islamic finance concepts

---

**🕌 Bismillah! May this tool help you achieve financial success through halal means.**

**As-salamu alaykum!**
