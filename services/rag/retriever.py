"""
RAG retrieval system using Chroma vector database
"""
import os
from typing import List, Dict, Any
import chromadb
from chromadb.config import Settings
from dotenv import load_dotenv

load_dotenv()

# Initialize Chroma client
CHROMA_PATH = os.getenv("CHROMA_PATH", "./data/chroma_db")
client = chromadb.PersistentClient(path=CHROMA_PATH)

# Get or create collections
try:
    products_collection = client.get_collection("products")
    glossary_collection = client.get_collection("islamic_glossary")
except:
    products_collection = None
    glossary_collection = None

def retrieve_documents(query: str, top_k: int = 5, collection_name: str = "products") -> List[Dict[str, Any]]:
    """
    Retrieve relevant documents from Chroma
    
    Args:
        query: Search query
        top_k: Number of results
        collection_name: Collection to search in
    
    Returns:
        List of retrieved documents with metadata
    """
    try:
        if collection_name == "products":
            collection = products_collection or client.get_collection("products")
        elif collection_name == "islamic_glossary":
            collection = glossary_collection or client.get_collection("islamic_glossary")
        else:
            return []
        
        # Query collection
        results = collection.query(
            query_texts=[query],
            n_results=top_k
        )
        
        # Format results
        documents = []
        if results and results['documents']:
            for i, doc in enumerate(results['documents'][0]):
                documents.append({
                    "content": doc,
                    "metadata": results['metadatas'][0][i] if results['metadatas'] else {},
                    "distance": results['distances'][0][i] if results['distances'] else None
                })
        
        return documents
    
    except Exception as e:
        print(f"Error retrieving documents: {e}")
        return []

def retrieve_products(query: str, top_k: int = 5) -> List[Dict[str, Any]]:
    """
    Retrieve relevant Islamic banking products
    
    Args:
        query: Search query describing user needs
        top_k: Number of products to return
    
    Returns:
        List of relevant products
    """
    return retrieve_documents(query, top_k, "products")

def retrieve_glossary(query: str, top_k: int = 3) -> List[Dict[str, Any]]:
    """
    Retrieve Islamic banking terminology explanations
    
    Args:
        query: Term or question to look up
        top_k: Number of results
    
    Returns:
        List of relevant glossary entries
    """
    return retrieve_documents(query, top_k, "islamic_glossary")

def hybrid_search(query: str, user_context: Dict[str, Any] = None) -> Dict[str, Any]:
    """
    Perform hybrid search combining vector similarity and user context
    
    Args:
        query: Search query
        user_context: User information for filtering
    
    Returns:
        Combined search results
    """
    # Vector search
    products = retrieve_products(query, top_k=10)
    
    # Filter by user context if provided
    if user_context:
        risk_tolerance = user_context.get('risk_tolerance')
        monthly_income = user_context.get('monthly_income')
        
        # Apply filters (simplified logic)
        filtered = []
        for product in products:
            metadata = product.get('metadata', {})
            
            # Risk filter
            if risk_tolerance:
                product_risk = metadata.get('risk_level', '')
                if risk_tolerance == 'low' and 'high' in product_risk:
                    continue
                if risk_tolerance == 'conservative' and 'medium' in product_risk:
                    continue
            
            # Income filter
            if monthly_income:
                min_amount = metadata.get('min_amount', 0)
                if min_amount > monthly_income * 0.3:  # Max 30% of income
                    continue
            
            filtered.append(product)
        
        products = filtered[:5]
    
    return {
        "products": products,
        "count": len(products)
    }

