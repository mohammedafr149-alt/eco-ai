import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT
import os
from dotenv import load_dotenv

load_dotenv()

# We will first connect to default postgres db to ensure ecochoice_db exists
DB_SERVER = os.getenv("POSTGRES_SERVER", "localhost")
DB_PORT = os.getenv("POSTGRES_PORT", "5432")
DB_USER = os.getenv("POSTGRES_USER", "postgres")
DB_PASSWORD = os.getenv("POSTGRES_PASSWORD", "postgres")
DB_NAME = os.getenv("POSTGRES_DB", "ecochoice_db")

def create_db_if_not_exists():
    try:
        # Connect to default 'postgres' database to create new db
        conn = psycopg2.connect(
            dbname='postgres',
            user=DB_USER,
            password=DB_PASSWORD,
            host=DB_SERVER,
            port=DB_PORT
        )
        conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        cursor = conn.cursor()
        
        # Check if database exists
        cursor.execute(f"SELECT 1 FROM pg_catalog.pg_database WHERE datname = '{DB_NAME}'")
        exists = cursor.fetchone()
        
        if not exists:
            print(f"Creating database {DB_NAME}...")
            cursor.execute(f"CREATE DATABASE {DB_NAME}")
        else:
            print(f"Database {DB_NAME} already exists.")
            
        cursor.close()
        conn.close()
        return True
    except Exception as e:
        print(f"Could not connect to postgres server: {e}")
        print("Please ensure PostgreSQL is running locally on port 5432 and credentials match.")
        return False

def run_migration_and_seed():
    DATABASE_URL = os.getenv("DATABASE_URL", f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_SERVER}:{DB_PORT}/{DB_NAME}")
    try:
        print(f"Connecting to {DATABASE_URL}...")
        conn = psycopg2.connect(DATABASE_URL)
        conn.autocommit = True
        cursor = conn.cursor()
        
        # Read schema.sql
        with open("app/models/schema.sql", "r") as f:
            schema_sql = f.read()
        
        print("Applying schema migrations...")
        cursor.execute(schema_sql)
        print("Schema successfully created/verified.")
        
        # Insert baseline seed data (clear first to avoid duplicates)
        print("Inserting baseline seed data...")
        cursor.execute("TRUNCATE TABLE circular_alternatives CASCADE;")
        cursor.execute("TRUNCATE TABLE green_claim_audits CASCADE;")
        cursor.execute("TRUNCATE TABLE products CASCADE;")
        
        seed_products_sql = """
        INSERT INTO products (name, brand, category, price_inr, durability_rating, embodied_co2e_kg) VALUES
        ('EcoSteel Insulated Bottle', 'EcoBrand', 'water_bottle', 499.00, 9.2, 1.2),
        ('Standard Poly Bottle', 'Generic', 'water_bottle', 299.00, 5.1, 3.8),
        ('Budget Single Flask', 'ValueMakers', 'water_bottle', 199.00, 3.5, 5.1);
        """
        cursor.execute(seed_products_sql)
        
        seed_circular_sql = """
        INSERT INTO circular_alternatives (category, alternative_type, title, estimated_cost_inr, co2e_savings_kg) VALUES
        ('water_bottle', 'repair', 'Repair Existing Cap', 40.00, 3.8),
        ('water_bottle', 'second_hand', 'Certified Pre-Owned', 250.00, 3.1);
        """
        cursor.execute(seed_circular_sql)
        
        print("Seed data successfully injected.")
        
        cursor.close()
        conn.close()
        print("Phase 2 Migration Test Complete!")
    except Exception as e:
        print(f"Database error during migration: {e}")

if __name__ == "__main__":
    if create_db_if_not_exists():
        run_migration_and_seed()
