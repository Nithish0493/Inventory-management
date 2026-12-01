
from sqlalchemy import text
from database import engine

try:
    with engine.connect() as connection:
        result = connection.execute(text("SELECT current_database()"))
        print("Connected successfully!")
        print("Database:", result.scalar())
except Exception as error:
    print("Database connection failed:")
    print(error)





DATABASE_URL=postgresql+psycopg://admin:myproject%40123@localhost:5432/inventory_db


POSTGRES_USER=admin
POSTGRES_PASSWORD=Admin@123
POSTGRES_DB=inventory_db

DATABASE_URL=postgresql+psycopg://admin:Admin%40123@db:5432/inventory_db