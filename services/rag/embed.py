"""
Embedding generation script for RAG system
"""
import os
import sys
from pathlib import Path
import json
from typing import List, Dict, Any
import chromadb
from chromadb.config import Settings
from openai import OpenAI
from dotenv import load_dotenv
import pandas as pd

# Add project root to path
project_root = Path(__file__).parent.parent.parent
sys.path.insert(0, str(project_root))

load_dotenv()

# Initialize OpenAI client
client = OpenAI(
    api_key=os.getenv("NEURALDEEP_API_KEY"),
    base_url=os.getenv("NEURALDEEP_BASE_URL")
)

EMBED_MODEL = os.getenv("EMBED_MODEL", "text-embedding-3-small")
CHROMA_PATH = os.getenv("CHROMA_PATH", "./data/chroma_db")

def get_embedding(text: str) -> List[float]:
    """Get embedding vector for text"""
    response = client.embeddings.create(
        model=EMBED_MODEL,
        input=text
    )
    return response.data[0].embedding

def embed_products():
    """Generate embeddings for Islamic banking products"""
    print("📦 Embedding products...")
    
    # Initialize Chroma
    chroma_client = chromadb.PersistentClient(path=CHROMA_PATH)
    
    # Delete existing collection if it exists
    try:
        chroma_client.delete_collection("products")
    except:
        pass
    
    # Create new collection
    collection = chroma_client.create_collection(
        name="products",
        metadata={"description": "Islamic banking products"}
    )
    
    # Load products from database
    from apps.api.database import engine
    
    query = "SELECT * FROM product_index WHERE is_halal = TRUE"
    df = pd.read_sql(query, engine)
    
    print(f"Found {len(df)} products to embed")
    
    # Generate embeddings and add to Chroma
    for idx, row in df.iterrows():
        # Create text representation
        text = f"""
        Product: {row['product_name']}
        Type: {row['product_type']}
        Bank: {row['bank_name']}
        Description: {row['description']}
        Features: {row['features']}
        Profit Rate: {row['profit_rate']}%
        Risk Level: {row['risk_level']}
        Shariah: {row['shariah_certification']}
        """
        
        # Get embedding
        embedding = get_embedding(text)
        
        # Add to collection
        collection.add(
            ids=[str(row['id'])],
            embeddings=[embedding],
            documents=[text],
            metadatas=[{
                "product_name": row['product_name'],
                "product_type": row['product_type'],
                "bank_name": row['bank_name'],
                "profit_rate": float(row['profit_rate']) if pd.notna(row['profit_rate']) else 0.0,
                "risk_level": row['risk_level'],
                "min_amount": float(row['min_amount']) if pd.notna(row['min_amount']) else 0.0
            }]
        )
        
        print(f"  ✓ {row['product_name']}")
    
    print(f"✅ Embedded {len(df)} products\n")

def embed_glossary():
    """Generate embeddings for Islamic banking glossary"""
    print("📚 Embedding Islamic banking glossary...")
    
    # Initialize Chroma
    chroma_client = chromadb.PersistentClient(path=CHROMA_PATH)
    
    # Delete existing collection if it exists
    try:
        chroma_client.delete_collection("islamic_glossary")
    except:
        pass
    
    # Create new collection
    collection = chroma_client.create_collection(
        name="islamic_glossary",
        metadata={"description": "Islamic banking terminology"}
    )
    
    # Load glossary from data file
    glossary_path = project_root / "data" / "islamic_glossary.json"
    
    if not glossary_path.exists():
        print(f"⚠️  Glossary file not found at {glossary_path}")
        return
    
    with open(glossary_path, 'r', encoding='utf-8') as f:
        glossary = json.load(f)
    
    print(f"Found {len(glossary)} terms to embed")
    
    # Generate embeddings
    for idx, term_data in enumerate(glossary):
        term = term_data['term']
        definition = term_data['definition']
        examples = term_data.get('examples', '')
        
        # Create text representation
        text = f"Term: {term}\nDefinition: {definition}\nExamples: {examples}"
        
        # Get embedding
        embedding = get_embedding(text)
        
        # Add to collection
        collection.add(
            ids=[f"term_{idx}"],
            embeddings=[embedding],
            documents=[text],
            metadatas=[{
                "term": term,
                "category": term_data.get('category', 'general')
            }]
        )
        
        print(f"  ✓ {term}")
    
    print(f"✅ Embedded {len(glossary)} terms\n")

def main():
    """Main embedding script"""
    print("🚀 Starting embedding generation...\n")
    
    # Create data directory if it doesn't exist
    os.makedirs(CHROMA_PATH, exist_ok=True)
    
    try:
        embed_products()
        embed_glossary()
        print("🎉 All embeddings generated successfully!")
    
    except Exception as e:
        print(f"❌ Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()

