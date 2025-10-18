# 🏗️ System Architecture - Zaman AI Banking Assistant

**HackNU 2025 - Technical Design Document**

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Technology Stack](#technology-stack)
3. [System Architecture](#system-architecture)
4. [Agent System Design](#agent-system-design)
5. [Data Flow](#data-flow)
6. [Database Schema](#database-schema)
7. [RAG Implementation](#rag-implementation)
8. [API Design](#api-design)
9. [Frontend Architecture](#frontend-architecture)
10. [Security & Compliance](#security--compliance)

---

## 🎯 Overview

Zaman AI Banking Assistant is a production-grade multimodal AI banking platform that combines:

- **Natural Language Processing** - GPT-4o-mini for conversational AI
- **Multi-Agent Architecture** - 6 specialized agents using LangGraph
- **RAG System** - Chroma vector database for Islamic banking knowledge
- **Deterministic Math** - Feasibility calculations for financial planning
- **Modern UI** - Next.js + React + TailwindCSS + ECharts
- **Islamic Finance** - Shariah-compliant products and advice

### Core Principles

1. **Accuracy** - No hallucinations; only retrieved facts
2. **Transparency** - Show math and reasoning
3. **Privacy** - Secure user data handling
4. **Compliance** - 100% Shariah-compliant recommendations
5. **Scalability** - Modular design for easy extension

---

## 🛠️ Technology Stack

### Backend

| Component | Technology | Version | Purpose |
|-----------|-----------|---------|---------|
| **Framework** | FastAPI | 0.115+ | High-performance async API |
| **LLM** | GPT-4o-mini | latest | Conversational AI |
| **Orchestration** | LangGraph | 0.1+ | Multi-agent coordination |
| **Embeddings** | text-embedding-3-small | latest | Vector representations |
| **Vector DB** | Chroma | 0.4.0 | RAG retrieval |
| **Database** | PostgreSQL | 15+ | Relational data storage |
| **ORM** | SQLAlchemy | 2.0+ | Database abstraction |
| **Language** | Python | 3.11+ | Backend logic |
| **Package Manager** | Poetry | latest | Dependency management |

### Frontend

| Component | Technology | Version | Purpose |
|-----------|-----------|---------|---------|
| **Framework** | Next.js | 14+ | React framework |
| **UI Library** | React | 18+ | Component-based UI |
| **Styling** | Tailwind CSS | 3.3+ | Utility-first CSS |
| **Charts** | ECharts | 5.4+ | Data visualization |
| **HTTP Client** | Axios | 1.6+ | API requests |
| **Language** | TypeScript | 5.0+ | Type-safe JavaScript |
| **Package Manager** | npm | latest | Dependency management |

### Infrastructure

- **Database**: PostgreSQL 15 (relational data)
- **Vector Store**: Chroma (embeddings)
- **File Storage**: Local filesystem (can scale to S3)
- **Deployment**: Docker + Railway/Render

---

## 🏛️ System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │          Next.js Frontend (Port 3000)                │  │
│  │  • Chat Interface                                    │  │
│  │  • Dashboard with ECharts                            │  │
│  │  • Voice Input (Whisper integration)                 │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/REST
                         │ WebSocket (future)
┌────────────────────────▼────────────────────────────────────┐
│                      API GATEWAY LAYER                      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         FastAPI Backend (Port 8000)                  │  │
│  │  • CORS middleware                                   │  │
│  │  • Request validation (Pydantic)                     │  │
│  │  • Route handlers                                    │  │
│  │  • Error handling                                    │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ├─────────────────────────┐
                         │                         │
┌────────────────────────▼──────┐    ┌────────────▼──────────┐
│   ORCHESTRATOR LAYER          │    │    SERVICE LAYER      │
│  ┌────────────────────────┐   │    │  ┌─────────────────┐ │
│  │  LangGraph Agent       │   │    │  │  Tools Module   │ │
│  │  • Intent classifier   │   │    │  │  • DB queries   │ │
│  │  • Agent router        │   │    │  │  • RAG search   │ │
│  │  • Memory manager      │   │    │  │  • Chart gen    │ │
│  │  • Response builder    │   │    │  └─────────────────┘ │
│  └────────────────────────┘   │    │                       │
│                                │    │  ┌─────────────────┐ │
│  ┌────────────────────────┐   │    │  │ Scoring Module  │ │
│  │  Specialized Agents    │   │    │  │  • Feasibility  │ │
│  │  • Planner             │───┼────┼──│    calculation  │ │
│  │  • Analyzer            │   │    │  │  • Math logic   │ │
│  │  • Recommender         │   │    │  └─────────────────┘ │
│  │  • Coach               │   │    │                       │
│  │  • Explainer           │   │    └───────────────────────┘
│  └────────────────────────┘   │
└───────────────┬────────────────┘
                │
    ┌───────────┴────────────┬─────────────┐
    │                        │             │
┌───▼────────┐    ┌──────────▼─────┐    ┌─▼──────────┐
│ GPT-4o-mini│    │  PostgreSQL    │    │  Chroma    │
│  (OpenAI)  │    │  • Users       │    │  • Products│
│            │    │  • Goals       │    │  • Glossary│
│  NeuralDeep│    │  • Transactions│    │            │
│    Hub     │    │  • Plans       │    │  Vectors   │
└────────────┘    │  • Products    │    └────────────┘
                  └────────────────┘
```

### Component Layers

#### 1. **Client Layer**
- Next.js 14 with App Router
- Server-side rendering for performance
- Responsive design (mobile + desktop)
- Real-time chat interface
- Interactive dashboards with ECharts

#### 2. **API Gateway Layer**
- FastAPI with async support
- CORS middleware for cross-origin requests
- Pydantic validation for type safety
- OpenAPI/Swagger documentation
- Health check endpoints

#### 3. **Orchestrator Layer**
- LangGraph for agent coordination
- Intent classification (keyword + LLM hybrid)
- Conversation memory management
- Agent routing logic
- Response aggregation

#### 4. **Service Layer**
- Database tools (CRUD operations)
- RAG retrieval (semantic search)
- Scoring module (feasibility math)
- Chart generation
- CSV import/export

#### 5. **Data Layer**
- PostgreSQL for structured data
- Chroma for vector embeddings
- Local file storage

---

## 🤖 Agent System Design

### Agent Architecture

```
                    ┌─────────────────┐
                    │  User Message   │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │  ORCHESTRATOR   │
                    │  (Router Agent) │
                    └────────┬────────┘
                             │
           ┌─────────────────┼─────────────────┐
           │                 │                 │
    ┌──────▼──────┐   ┌──────▼──────┐   ┌─────▼──────┐
    │   PLANNER   │   │  ANALYZER   │   │ RECOMMENDER│
    │             │   │             │   │            │
    │ • Feasibility│   │ • Categorize│   │ • RAG      │
    │ • Math      │   │ • Insights  │   │ • Match    │
    │ • Timeline  │   │ • Charts    │   │ • Explain  │
    └─────────────┘   └─────────────┘   └────────────┘
           │                 │                 │
    ┌──────▼──────┐   ┌──────▼──────┐
    │    COACH    │   │  EXPLAINER  │
    │             │   │             │
    │ • Habits    │   │ • Terms     │
    │ • Stress    │   │ • Glossary  │
    │ • Motivation│   │ • Education │
    └─────────────┘   └─────────────┘
```

### Agent Specifications

#### 1. **Orchestrator** (Main Router)

**Purpose**: Route requests to specialized agents

**Responsibilities**:
- Parse user intent
- Maintain conversation context
- Route to appropriate agent
- Aggregate responses
- Handle general conversation

**Logic**:
```python
def classify_intent(message):
    keywords = {
        'plan': ['goal', 'save', 'target', 'achieve'],
        'analyze': ['spend', 'expense', 'budget'],
        'recommend': ['product', 'investment', 'account'],
        'coach': ['habit', 'stress', 'motivated'],
        'explain': ['what is', 'murabaha', 'halal']
    }
    # Match keywords or use LLM for ambiguous cases
```

#### 2. **Planner** (Financial Planning)

**Purpose**: Create achievable financial goals with feasibility analysis

**Input**:
- User income
- Monthly expenses
- Goal target amount
- Deadline
- Risk tolerance

**Output**:
- Feasibility score (0-100)
- Required monthly savings
- Investment strategy
- Success probability
- Action plan

**Math Engine**:
```python
def calculate_feasibility(target, current, income, expenses, months):
    disposable = income - expenses
    required_monthly = (target - current) / months
    percentage = required_monthly / disposable * 100
    
    if percentage <= 30:
        return 95  # Highly feasible
    elif percentage <= 50:
        return 80  # Feasible
    # ... etc
```

**Key Features**:
- Deterministic calculations (no hallucinations)
- Compound interest projections
- Risk-adjusted returns
- Timeline adjustments

#### 3. **Analyzer** (Expense Analysis)

**Purpose**: Categorize transactions and generate insights

**Input**:
- Transaction history
- Date range
- Category filters

**Output**:
- Spending by category
- Trends and patterns
- Insights and recommendations
- Visualizations (pie, bar, line charts)

**Categories**:
- Essential: Housing, Food, Transport, Healthcare
- Discretionary: Entertainment, Shopping, Travel
- Financial: Savings, Debt, Zakat

**Insights Generation**:
- High-impact categories
- Month-over-month changes
- Unusual transactions
- Savings opportunities

#### 4. **Recommender** (Product Matching)

**Purpose**: Match users with Shariah-compliant banking products

**Flow**:
```
User Query → Embedding → Vector Search → Retrieve Products 
→ Filter by User Context → Rank by Relevance → Explain
```

**RAG Pipeline**:
1. Convert query to embedding
2. Search Chroma vector DB
3. Retrieve top-k products
4. Filter by risk tolerance, amount, etc.
5. Rank by match score
6. Generate explanation

**Product Types**:
- Savings: Murabaha, Wadiah
- Investment: Musharaka, Sukuk
- Financing: Ijara, Murabaha
- Protection: Takaful

**Filtering**:
- Risk match (conservative, moderate, aggressive)
- Amount suitability (min/max)
- Timeline compatibility
- Shariah compliance (mandatory)

#### 5. **Coach** (Behavioral Support)

**Purpose**: Help users build financial habits and reduce stress

**Topics**:
- Habit formation (automation, triggers)
- Stress management (perspective, coping)
- Motivation (goals, milestones)
- Behavioral change (small steps)

**Approach**:
- Empathetic and non-judgmental
- Actionable advice
- Islamic wisdom integration
- Gradual change focus

**Response Structure**:
- Acknowledge emotions
- Identify patterns
- Suggest strategies
- Provide affirmation
- Action steps

#### 6. **Explainer** (Islamic Finance Education)

**Purpose**: Educate users on Islamic banking concepts

**Sources**:
- Islamic glossary (20 core terms)
- RAG retrieval from knowledge base
- Quran and Hadith references

**Content**:
- Term definitions (Arabic + English)
- How it works (practical examples)
- Shariah basis (Islamic law)
- vs Conventional (comparisons)
- Use cases

**Terms Covered**:
- Murabaha, Musharaka, Mudaraba
- Ijara, Sukuk, Takaful
- Riba, Gharar, Maisir
- Zakat, Sadaqah, Halal/Haram

---

## 🔄 Data Flow

### Chat Request Flow

```
1. User sends message in frontend
   ↓
2. Frontend (Chat.tsx) → POST /api/chat
   ↓
3. FastAPI route handler validates request
   ↓
4. Orchestrator receives message
   ↓
5. Intent classification (keyword/LLM)
   ↓
6. Route to specialized agent
   ↓
7. Agent calls tools (DB, RAG, scoring)
   ↓
8. Agent generates structured response
   ↓
9. Orchestrator formats final message
   ↓
10. Return JSON to frontend
   ↓
11. Frontend displays message in chat
```

### RAG Retrieval Flow

```
1. User query: "I want to invest 1M KZT"
   ↓
2. Generate embedding via OpenAI API
   ↓
3. Query Chroma vector DB
   ↓
4. Retrieve top-5 similar products
   ↓
5. Filter by user context (risk, amount)
   ↓
6. Rank by relevance score
   ↓
7. Pass to LLM for explanation
   ↓
8. Return products + reasoning
```

### Goal Planning Flow

```
1. User: "Save 2M in 12 months"
   ↓
2. Extract parameters:
   - target_amount: 2000000
   - deadline: 2025-10-18
   - user_id: xxx
   ↓
3. Get user data (income, expenses)
   ↓
4. Calculate feasibility:
   - disposable_income = 250000
   - required_monthly = 166667
   - percentage = 67%
   - score = 65 (challenging)
   ↓
5. Generate plan with LLM:
   - Monthly savings: 166,667 KZT
   - Status: Challenging but achievable
   - Recommendations: [...]
   ↓
6. Save goal to database
   ↓
7. Save plan to database
   ↓
8. Return plan to user
```

---

## 🗄️ Database Schema

### Entity Relationship Diagram

```
┌──────────────┐        ┌──────────────────┐        ┌─────────────┐
│    users     │1      *│ financial_goals  │1      *│    plans    │
│──────────────│────────│──────────────────│────────│─────────────│
│ id (PK)      │        │ id (PK)          │        │ id (PK)     │
│ username     │        │ user_id (FK)     │        │ user_id (FK)│
│ email        │        │ goal_name        │        │ goal_id (FK)│
│ monthly_income│       │ target_amount    │        │ plan_data   │
│ risk_tolerance│       │ current_amount   │        │ monthly_...  │
└──────────────┘        │ deadline         │        └─────────────┘
        │               │ feasibility_score│
        │               └──────────────────┘
        │1
        │
        │*
┌──────────────┐        ┌──────────────────┐
│ transactions │        │ product_index    │
│──────────────│        │──────────────────│
│ id (PK)      │        │ id (PK)          │
│ user_id (FK) │        │ product_name     │
│ amount       │        │ product_type     │
│ category     │        │ profit_rate      │
│ trans_date   │        │ is_halal         │
└──────────────┘        │ shariah_cert     │
                        └──────────────────┘
                                │1
                                │
                                │*
                        ┌──────────────────┐
                        │ product_embeddings│
                        │──────────────────│
                        │ id (PK)          │
                        │ product_id (FK)  │
                        │ embedding_vector │
                        │ chunk_text       │
                        └──────────────────┘
```

### Key Tables

#### users
- User profiles and financial info
- Income, risk tolerance, preferences

#### financial_goals
- User-defined financial goals
- Target amounts, deadlines, feasibility scores

#### transactions
- Expense and income records
- Categorized, timestamped

#### plans
- Generated financial plans
- Monthly allocations, success probabilities
- JSONB for flexible plan data

#### product_index
- Islamic banking products catalog
- Murabaha, Musharaka, Ijara, Sukuk, Takaful
- Shariah certification info

#### product_embeddings
- Vector embeddings for RAG
- Generated from product descriptions
- Stored in Chroma, indexed here

---

## 🧠 RAG Implementation

### Embedding Strategy

**Model**: text-embedding-3-small (OpenAI via NeuralDeep)

**Dimensions**: 1536

**Text Preparation**:
```python
def create_product_text(product):
    return f"""
    Product: {product.name}
    Type: {product.type}
    Description: {product.description}
    Features: {product.features}
    Risk: {product.risk_level}
    Shariah: {product.shariah_cert}
    """
```

### Vector Database

**Technology**: Chroma 0.4.0

**Collections**:
1. **products** - Islamic banking products
2. **islamic_glossary** - Finance terminology

**Indexing**:
- Automatic HNSW index
- Cosine similarity
- Fast approximate nearest neighbor search

### Retrieval Process

```python
def retrieve_products(query, top_k=5):
    # 1. Generate embedding
    embedding = get_embedding(query)
    
    # 2. Search Chroma
    results = collection.query(
        query_embeddings=[embedding],
        n_results=top_k
    )
    
    # 3. Return with metadata
    return format_results(results)
```

### Hybrid Search

Combines vector similarity with filters:

```python
def hybrid_search(query, user_context):
    # Vector search
    candidates = retrieve_products(query, top_k=10)
    
    # Filter by user context
    filtered = []
    for product in candidates:
        if matches_risk(product, user_context.risk):
            if matches_amount(product, user_context.income):
                filtered.append(product)
    
    return filtered[:5]
```

---

## 🔌 API Design

### REST Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/` | Root/welcome |
| GET | `/health` | Health check |
| POST | `/api/chat` | Main chat interface |
| POST | `/api/analyze` | Expense analysis |
| POST | `/api/recommend` | Product recommendations |
| POST | `/api/voice_transcribe` | Speech-to-text |
| GET | `/api/goals/{user_id}` | Get user goals |
| POST | `/api/goals` | Create goal |
| DELETE | `/api/goals/{user_id}/{goal_id}` | Delete goal |
| GET | `/api/transactions/{user_id}` | Get transactions |
| POST | `/api/transactions` | Create transaction |
| POST | `/api/transactions/import_csv` | Import CSV |
| POST | `/api/reports` | Generate reports |

### Request/Response Models

**ChatRequest**:
```typescript
{
  user_id: string
  message: string
  session_id?: string
  context?: object
}
```

**ChatResponse**:
```typescript
{
  message: string
  agent?: string
  data?: object
  session_id: string
}
```

---

## 🎨 Frontend Architecture

### Component Structure

```
app/
├── layout.tsx          # Root layout
├── page.tsx            # Main page (chat/dashboard toggle)
└── globals.css         # Global styles

components/
├── Header.tsx          # Navigation bar
├── Chat.tsx            # Chat interface
└── Dashboard.tsx       # Dashboard with charts
```

### State Management

- Local useState for UI state
- Axios for API calls
- Session storage for chat history (future: Redux/Zustand)

### Visualization

**ECharts** for interactive charts:
- Pie charts (spending breakdown)
- Bar charts (goals progress)
- Line charts (trends over time)

---

## 🔐 Security & Compliance

### Authentication (Future)
- JWT tokens
- OAuth 2.0 for social login
- Role-based access control

### Data Privacy
- User data encrypted at rest
- HTTPS in production
- GDPR-compliant data handling

### Shariah Compliance
- 100% halal product recommendations
- No interest (riba) calculations
- Ethical investment screening
- Shariah board certification verification

### API Security
- Rate limiting
- Input validation (Pydantic)
- SQL injection prevention (parameterized queries)
- CORS restrictions

---

## 🚀 Scalability

### Horizontal Scaling
- Stateless backend (can run multiple instances)
- PostgreSQL connection pooling
- CDN for frontend static assets

### Performance Optimization
- Database indexing on frequently queried fields
- Caching with Redis (future)
- Lazy loading in frontend
- Batch embedding generation

### Monitoring (Future)
- Application logs
- Performance metrics
- Error tracking (Sentry)
- User analytics

---

## 📊 Deployment Architecture

```
┌─────────────────────────────────────────┐
│           Load Balancer                 │
│         (Railway/Render)                │
└───────────┬─────────────┬───────────────┘
            │             │
    ┌───────▼──────┐   ┌──▼───────────┐
    │   Frontend   │   │   Backend    │
    │   (Next.js)  │   │   (FastAPI)  │
    │   Port 3000  │   │   Port 8000  │
    └──────────────┘   └──────┬───────┘
                              │
                 ┌────────────┴────────────┐
                 │                         │
         ┌───────▼────────┐       ┌────────▼──────┐
         │  PostgreSQL    │       │    Chroma     │
         │   (Database)   │       │  (Vectors)    │
         └────────────────┘       └───────────────┘
```

---

**Built with ❤️ for HackNU 2025**

**🕌 Alhamdulillah - All praise is due to Allah**

