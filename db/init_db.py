"""
Database initialization script for Zaman AI Banking Assistant
"""
import os
import sys
from pathlib import Path
from dotenv import load_dotenv
import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT

# Add project root to path
project_root = Path(__file__).parent.parent
sys.path.insert(0, str(project_root))

# Load environment variables
load_dotenv()

def parse_postgres_url(url: str) -> dict:
    """Parse PostgreSQL URL into connection parameters"""
    # Remove postgresql+psycopg2:// or postgresql://
    url = url.replace("postgresql+psycopg2://", "").replace("postgresql://", "")
    
    # Split user:pass@host:port/db
    auth, remainder = url.split("@")
    user, password = auth.split(":")
    host_port, dbname = remainder.split("/")
    
    if ":" in host_port:
        host, port = host_port.split(":")
    else:
        host = host_port
        port = "5432"
    
    return {
        "user": user,
        "password": password,
        "host": host,
        "port": port,
        "dbname": dbname
    }

def init_database():
    """Initialize the PostgreSQL database"""
    postgres_url = os.getenv("POSTGRES_URL")
    if not postgres_url:
        print("[ERROR] POSTGRES_URL not found in environment variables")
        sys.exit(1)
    
    conn_params = parse_postgres_url(postgres_url)
    dbname = conn_params.pop("dbname")
    
    # Connect to PostgreSQL server (default postgres database)
    try:
        print("[*] Connecting to PostgreSQL server...")
        conn = psycopg2.connect(**conn_params, dbname="postgres")
        conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        cursor = conn.cursor()
        
        # Check if database exists
        cursor.execute(f"SELECT 1 FROM pg_database WHERE datname = '{dbname}'")
        exists = cursor.fetchone()
        
        if not exists:
            print(f"[+] Creating database '{dbname}'...")
            cursor.execute(f"CREATE DATABASE {dbname}")
            print(f"[OK] Database '{dbname}' created successfully")
        else:
            print(f"[INFO] Database '{dbname}' already exists")
        
        cursor.close()
        conn.close()
        
        # Connect to the target database and run schema
        print(f"[*] Connecting to database '{dbname}'...")
        conn_params["dbname"] = dbname
        conn = psycopg2.connect(**conn_params)
        cursor = conn.cursor()
        
        # Read and execute schema
        schema_path = Path(__file__).parent / "schema.sql"
        print(f"[*] Executing schema from {schema_path}...")
        
        with open(schema_path, "r") as f:
            schema_sql = f.read()
        
        try:
            cursor.execute(schema_sql)
            conn.commit()
            print("[OK] Database schema applied successfully")
        except Exception as schema_error:
            conn.rollback()
            if "already exists" in str(schema_error):
                print("[INFO] Database tables already exist, skipping schema creation")
            else:
                print(f"[WARN] Schema warning: {schema_error}")
                print("       Continuing with seed data...")
        
        # Insert seed data
        print("[*] Checking and inserting seed data...")
        seed_sql = """
        -- Create demo user
        INSERT INTO users (id, username, email, full_name, monthly_income, risk_tolerance)
        VALUES (
            '00000000-0000-0000-0000-000000000001',
            'demo_user',
            'demo@zamanbank.kz',
            'Demo User',
            500000.00,
            'moderate'
        )
        ON CONFLICT (username) DO NOTHING;
        
        -- Insert sample Islamic banking products
        INSERT INTO product_index (product_name, product_type, bank_name, description, features, min_amount, max_amount, profit_rate, term_months, is_halal, shariah_certification, risk_level)
        VALUES 
        (
            'Murabaha Savings Account',
            'savings',
            'Zaman Bank',
            'Islamic savings account with profit-sharing based on Murabaha principles. Your funds are invested in Shariah-compliant assets.',
            '{"withdrawal": "anytime", "profit_distribution": "monthly", "minimum_balance": 10000}',
            10000.00,
            NULL,
            5.5,
            NULL,
            TRUE,
            'Certified by Shariah Board of Zaman Bank',
            'low'
        ),
        (
            'Musharaka Investment Deposit',
            'investment',
            'Zaman Bank',
            'Partnership-based investment where profits and losses are shared. Higher returns for longer terms.',
            '{"profit_sharing": "60/40", "investment_sectors": ["real estate", "trade"], "quarterly_reports": true}',
            100000.00,
            5000000.00,
            8.5,
            12,
            TRUE,
            'Certified by Shariah Board of Zaman Bank',
            'medium'
        ),
        (
            'Ijara Car Financing',
            'financing',
            'Zaman Bank',
            'Islamic car lease-to-own financing. The bank purchases the car and leases it to you with option to buy.',
            '{"down_payment": "20%", "max_term": "60 months", "early_settlement": "allowed"}',
            1000000.00,
            20000000.00,
            9.5,
            60,
            TRUE,
            'Certified by Shariah Board of Zaman Bank',
            'medium'
        ),
        (
            'Sukuk Investment Portfolio',
            'investment',
            'Zaman Bank',
            'Diversified portfolio of Islamic bonds (Sukuk) from government and corporate issuers.',
            '{"diversification": "10+ issuers", "liquidity": "quarterly", "min_holding": "6 months"}',
            500000.00,
            10000000.00,
            7.2,
            24,
            TRUE,
            'Certified by Shariah Board of Zaman Bank',
            'low-medium'
        ),
        (
            'Takaful Family Protection',
            'insurance',
            'Zaman Bank',
            'Islamic family protection plan based on cooperative insurance principles. Coverage for death, disability, and critical illness.',
            '{"coverage": "up to 50M KZT", "family_members": "included", "investment_component": true}',
            50000.00,
            500000.00,
            NULL,
            240,
            TRUE,
            'Certified by Shariah Board of Zaman Bank',
            'low'
        )
        ON CONFLICT DO NOTHING;
        """
        
        try:
            cursor.execute(seed_sql)
            conn.commit()
            print("[OK] Seed data inserted successfully")
        except Exception as seed_error:
            conn.rollback()
            if "already exists" in str(seed_error) or "duplicate" in str(seed_error).lower():
                print("[INFO] Seed data already exists, skipping")
            else:
                print(f"[WARN] Seed data warning: {seed_error}")
        
        cursor.close()
        conn.close()
        
        print("\n" + "="*50)
        print("DATABASE INITIALIZATION COMPLETE!")
        print("="*50)
        print(f"Database: {dbname}")
        print(f"Demo user: demo_user (demo@zamanbank.kz)")
        print(f"Demo user ID: 00000000-0000-0000-0000-000000000001")
        print("="*50)
        
    except Exception as e:
        print(f"[ERROR] {e}")
        sys.exit(1)

if __name__ == "__main__":
    init_database()

