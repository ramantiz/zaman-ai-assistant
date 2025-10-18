"""
Pydantic models for API requests and responses
"""
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import date, datetime
from uuid import UUID

# Chat models
class ChatMessage(BaseModel):
    role: str
    content: str
    
class ChatRequest(BaseModel):
    user_id: str
    message: str
    session_id: Optional[str] = None
    context: Optional[Dict[str, Any]] = None

class ChatResponse(BaseModel):
    message: str
    agent: Optional[str] = None
    data: Optional[Dict[str, Any]] = None
    session_id: str

# Analyze models
class AnalyzeRequest(BaseModel):
    user_id: str
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    category: Optional[str] = None

class AnalyzeResponse(BaseModel):
    summary: str
    categories: Dict[str, float]
    insights: List[str]
    chart_data: Optional[Dict[str, Any]] = None

# Recommend models
class RecommendRequest(BaseModel):
    user_id: str
    goal: Optional[str] = None
    amount: Optional[float] = None
    risk_tolerance: Optional[str] = None

class ProductRecommendation(BaseModel):
    product_name: str
    product_type: str
    bank_name: str
    description: str
    profit_rate: Optional[float]
    risk_level: str
    reasoning: str
    match_score: float

class RecommendResponse(BaseModel):
    message: str
    products: List[ProductRecommendation]

# Voice models
class VoiceTranscribeRequest(BaseModel):
    audio_data: str  # base64 encoded audio
    format: str = "wav"

class VoiceTranscribeResponse(BaseModel):
    text: str
    confidence: Optional[float] = None

# Goal models
class GoalCreate(BaseModel):
    user_id: str
    goal_name: str
    target_amount: float
    deadline: Optional[date] = None
    category: Optional[str] = None
    priority: str = "medium"

class Goal(BaseModel):
    id: UUID
    user_id: UUID
    goal_name: str
    target_amount: float
    current_amount: float
    deadline: Optional[date]
    priority: str
    category: Optional[str]
    status: str
    feasibility_score: Optional[float]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Transaction models
class TransactionCreate(BaseModel):
    user_id: str
    amount: float
    category: str
    subcategory: Optional[str] = None
    description: Optional[str] = None
    transaction_date: date
    transaction_type: str
    merchant: Optional[str] = None
    notes: Optional[str] = None

class Transaction(BaseModel):
    id: UUID
    user_id: UUID
    amount: float
    category: str
    subcategory: Optional[str]
    description: Optional[str]
    transaction_date: date
    transaction_type: str
    merchant: Optional[str]
    notes: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True

# Report models
class ReportRequest(BaseModel):
    user_id: str
    report_type: str
    start_date: Optional[date] = None
    end_date: Optional[date] = None

class ReportResponse(BaseModel):
    report_type: str
    generated_at: datetime
    data: Dict[str, Any]
    summary: str
    visualizations: Optional[List[Dict[str, Any]]] = None

