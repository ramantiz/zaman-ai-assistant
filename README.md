# 🏦 Zaman AI Banking Assistant

**HackNU 2025 Submission**

A production-grade multimodal AI banking assistant for Zaman Bank featuring:
- 🎙️ Voice + Text Chat (Whisper-1)
- 💰 Financial Goal Planning with Feasibility Analysis
- 📊 Expense Analysis & Visualization
- 🕌 Islamic-Compliant Product Recommendations (RAG)
- 🧘 Habit & Stress Coaching
- 🧠 Persistent User Memory

## 🚀 Tech Stack

**Backend:**
- Python 3.11 + FastAPI 0.115+
- LangChain 0.2+ / LangGraph 0.1+
- PostgreSQL 15
- Chroma 0.4.0 (Vector DB)

**Frontend:**
- Next.js 14 + React 18
- Tailwind CSS
- ECharts for visualization

**AI Models:**
- GPT-4o-mini via NeuralDeep Hub
- Whisper-1 for STT/TTS

## 📦 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 20+
- PostgreSQL 15+
- Poetry (Python dependency manager)

### One-Click Setup

```bash
chmod +x setup.sh
./setup.sh
```

This will:
1. Install Python dependencies via Poetry
2. Install Node.js dependencies
3. Initialize PostgreSQL database
4. Generate embeddings for RAG
5. Start backend (port 8000) and frontend (port 3000)

### Manual Setup

1. **Install Dependencies**
```bash
# Backend
poetry install

# Frontend
npm install
```

2. **Configure Environment**
```bash
cp .env.example .env
# Edit .env with your credentials
```

3. **Initialize Database**
```bash
poetry run python db/init_db.py
```

4. **Generate Embeddings**
```bash
poetry run python services/rag/embed.py
```

5. **Run Services**
```bash
# Backend (Terminal 1)
poetry run dev

# Frontend (Terminal 2)
npm run dev
```

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│         Next.js Chat + Voice UI             │
└───────────────┬─────────────────────────────┘
                │
┌───────────────▼─────────────────────────────┐
│           FastAPI Backend                   │
├─────────────────────────────────────────────┤
│  • LangGraph Orchestrator                   │
│  • 5 Specialized Agents                     │
│  • Tools (DB, RAG, Charts)                  │
└┬────────┬────────┬─────────┬────────────────┘
 │        │        │         │
 │        │        │         │
 ▼        ▼        ▼         ▼
GPT-4o  Chroma  PostgreSQL  Whisper-1
```

## 🧩 Agents

1. **Orchestrator** - Routes requests and maintains conversation memory
2. **Planner** - Creates financial goals with feasibility analysis
3. **Analyzer** - Categorizes expenses and generates insights
4. **Recommender** - Suggests Islamic-compliant banking products
5. **Coach** - Provides habit formation and stress management advice
6. **Explainer** - Answers questions about Islamic banking terms

## 📚 API Endpoints

- `POST /api/chat` - Main chat interface
- `POST /api/analyze` - Expense analysis
- `POST /api/recommend` - Product recommendations
- `POST /api/voice_transcribe` - Voice to text
- `GET/POST /api/goals` - Financial goals CRUD
- `GET/POST /api/transactions` - Transaction management
- `GET /api/reports` - Generate reports

## 🗄️ Database Schema

See `db/schema.sql` for complete schema including:
- users
- financial_goals
- transactions
- plans
- product_index
- product_embeddings

## 🔐 Environment Variables

See `.env.example` for required configuration.

## 📄 License

MIT License - HackNU 2025

