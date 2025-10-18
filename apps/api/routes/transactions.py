"""
Transactions endpoint - Transaction management
"""
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from apps.api.models import TransactionCreate, Transaction
from apps.api.database import get_db
from typing import List, Optional

router = APIRouter()

@router.post("/transactions", response_model=Transaction)
async def create_transaction(transaction: TransactionCreate, db: Session = Depends(get_db)):
    """
    Create a new transaction
    """
    try:
        query = """
            INSERT INTO transactions 
            (user_id, amount, category, subcategory, description, transaction_date, transaction_type, merchant, notes)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
            RETURNING *
        """
        
        from apps.api.database import engine
        import pandas as pd
        
        with engine.connect() as conn:
            result = conn.execute(
                query,
                (
                    transaction.user_id,
                    transaction.amount,
                    transaction.category,
                    transaction.subcategory,
                    transaction.description,
                    transaction.transaction_date,
                    transaction.transaction_type,
                    transaction.merchant,
                    transaction.notes
                )
            )
            conn.commit()
            row = result.fetchone()
        
        return dict(row)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Transaction creation error: {str(e)}")

@router.get("/transactions/{user_id}", response_model=List[Transaction])
async def get_transactions(
    user_id: str,
    limit: Optional[int] = 100,
    offset: Optional[int] = 0,
    category: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """
    Get transactions for a user
    """
    try:
        query = """
            SELECT * FROM transactions 
            WHERE user_id = %s
        """
        params = [user_id]
        
        if category:
            query += " AND category = %s"
            params.append(category)
        
        query += " ORDER BY transaction_date DESC LIMIT %s OFFSET %s"
        params.extend([limit, offset])
        
        from apps.api.database import engine
        import pandas as pd
        
        df = pd.read_sql(query, engine, params=params)
        transactions = df.to_dict('records')
        
        return transactions
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching transactions: {str(e)}")

@router.post("/transactions/import_csv")
async def import_csv(user_id: str, csv_data: str):
    """
    Import transactions from CSV
    """
    try:
        from services.orchestrator.tools import import_csv as import_csv_tool
        
        result = import_csv_tool(user_id, csv_data)
        
        return {
            "message": "Transactions imported successfully",
            "count": result["count"]
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"CSV import error: {str(e)}")

