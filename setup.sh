#!/bin/bash

# ============================================
# Zaman AI Banking Assistant - Setup Script
# HackNU 2025
# ============================================

set -e

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo ""
echo -e "${BLUE}╔════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   🏦 Zaman AI Banking Assistant Setup    ║${NC}"
echo -e "${BLUE}║          HackNU 2025                      ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════╝${NC}"
echo ""

# Check prerequisites
echo -e "${BLUE}📋 Step 1/7: Checking prerequisites...${NC}"

check_command() {
    if ! command -v $1 &> /dev/null; then
        echo -e "${RED}❌ $1 is not installed${NC}"
        echo -e "${YELLOW}   Please install $2${NC}"
        return 1
    else
        echo -e "${GREEN}   ✓ $1 found${NC}"
        return 0
    fi
}

all_good=true
check_command python3 "Python 3.11+" || all_good=false
check_command node "Node.js 20+" || all_good=false
check_command psql "PostgreSQL 15+" || all_good=false

if [ "$all_good" = false ]; then
    echo -e "${RED}❌ Missing required dependencies. Please install them first.${NC}"
    exit 1
fi

# Check/Install Poetry
if ! command -v poetry &> /dev/null; then
    echo -e "${YELLOW}⚙️  Poetry not found. Installing...${NC}"
    curl -sSL https://install.python-poetry.org | python3 -
    export PATH="$HOME/.local/bin:$PATH"
    echo -e "${GREEN}✅ Poetry installed${NC}"
else
    echo -e "${GREEN}   ✓ poetry found${NC}"
fi

echo ""

# Check .env file
echo -e "${BLUE}📝 Step 2/7: Configuring environment...${NC}"

if [ ! -f .env ]; then
    echo -e "${YELLOW}⚠️  .env file not found. Creating from template...${NC}"
    cp .env.example .env
    echo ""
    echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${RED}⚠️  IMPORTANT: Configure .env file before continuing!${NC}"
    echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
    echo "Required variables:"
    echo "  • NEURALDEEP_API_KEY=sk-your-key-here"
    echo "  • POSTGRES_URL=postgresql+psycopg2://user:pass@localhost:5432/zaman"
    echo ""
    read -p "Press Enter after configuring .env..."
    echo ""
fi

if [ -f .env ]; then
    echo -e "${GREEN}✅ .env file configured${NC}"
else
    echo -e "${RED}❌ .env file not found. Exiting.${NC}"
    exit 1
fi

echo ""

# Install Python dependencies
echo -e "${BLUE}📦 Step 3/7: Installing Python dependencies...${NC}"
echo -e "${YELLOW}   This may take a few minutes...${NC}"

poetry install --no-interaction

echo -e "${GREEN}✅ Python dependencies installed${NC}"
echo ""

# Install Node.js dependencies
echo -e "${BLUE}📦 Step 4/7: Installing Node.js dependencies...${NC}"
echo -e "${YELLOW}   This may take a few minutes...${NC}"

cd apps/web
npm install --silent
cd ../..

echo -e "${GREEN}✅ Node.js dependencies installed${NC}"
echo ""

# Create data directories
echo -e "${BLUE}📁 Creating data directories...${NC}"
mkdir -p data/chroma_db
mkdir -p data/uploads
echo -e "${GREEN}✅ Directories created${NC}"
echo ""

# Initialize database
echo -e "${BLUE}🗄️  Step 5/7: Initializing PostgreSQL database...${NC}"
echo -e "${YELLOW}   Creating schema and seeding data...${NC}"

if poetry run python db/init_db.py; then
    echo -e "${GREEN}✅ Database initialized successfully${NC}"
else
    echo -e "${RED}❌ Database initialization failed${NC}"
    echo -e "${YELLOW}   Check your POSTGRES_URL in .env${NC}"
    exit 1
fi

echo ""

# Generate embeddings
echo -e "${BLUE}🧠 Step 6/7: Generating embeddings for RAG...${NC}"
echo -e "${YELLOW}   This will create vector embeddings for:${NC}"
echo "   • Islamic banking products"
echo "   • Islamic finance glossary"

if poetry run python services/rag/embed.py; then
    echo -e "${GREEN}✅ Embeddings generated successfully${NC}"
else
    echo -e "${RED}❌ Embedding generation failed${NC}"
    echo -e "${YELLOW}   Check your NEURALDEEP_API_KEY in .env${NC}"
    exit 1
fi

echo ""

# Verify setup
echo -e "${BLUE}🔍 Step 7/7: Verifying setup...${NC}"

checks_passed=0
total_checks=4

# Check database
if poetry run python -c "from apps.api.database import engine; engine.connect()" 2>/dev/null; then
    echo -e "${GREEN}   ✓ Database connection${NC}"
    ((checks_passed++))
else
    echo -e "${RED}   ✗ Database connection${NC}"
fi

# Check embeddings
if [ -d "data/chroma_db" ] && [ "$(ls -A data/chroma_db)" ]; then
    echo -e "${GREEN}   ✓ Vector database${NC}"
    ((checks_passed++))
else
    echo -e "${RED}   ✗ Vector database${NC}"
fi

# Check Python packages
if poetry run python -c "import fastapi, langchain, chromadb" 2>/dev/null; then
    echo -e "${GREEN}   ✓ Python packages${NC}"
    ((checks_passed++))
else
    echo -e "${RED}   ✗ Python packages${NC}"
fi

# Check Node packages
if [ -d "apps/web/node_modules" ]; then
    echo -e "${GREEN}   ✓ Node.js packages${NC}"
    ((checks_passed++))
else
    echo -e "${RED}   ✗ Node.js packages${NC}"
fi

echo ""

if [ $checks_passed -eq $total_checks ]; then
    echo -e "${GREEN}╔════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║        🎉 Setup Complete! 🎉              ║${NC}"
    echo -e "${GREEN}╚════════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${BLUE}📖 Quick Start:${NC}"
    echo ""
    echo -e "${YELLOW}Terminal 1 - Start Backend:${NC}"
    echo "  poetry run dev"
    echo ""
    echo -e "${YELLOW}Terminal 2 - Start Frontend:${NC}"
    echo "  cd apps/web && npm run dev"
    echo ""
    echo -e "${GREEN}🌐 Access the application:${NC}"
    echo "  Frontend: http://localhost:3000"
    echo "  Backend:  http://localhost:8000"
    echo "  API Docs: http://localhost:8000/docs"
    echo ""
    echo -e "${GREEN}👤 Demo User:${NC}"
    echo "  ID: 00000000-0000-0000-0000-000000000001"
    echo "  Email: demo@zamanbank.kz"
    echo ""
    echo -e "${BLUE}📚 For more information:${NC}"
    echo "  • See QUICKSTART.md for detailed guide"
    echo "  • See ARCHITECTURE.md for system design"
    echo "  • See README.md for project overview"
    echo ""
    echo -e "${GREEN}🕌 As-salamu alaykum! May Allah bless your financial journey!${NC}"
    echo ""
else
    echo -e "${YELLOW}⚠️  Setup completed with warnings ($checks_passed/$total_checks checks passed)${NC}"
    echo -e "${YELLOW}   Review the logs above for issues${NC}"
fi
