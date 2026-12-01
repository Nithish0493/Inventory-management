
# 1. Use Python 3.10 as the base image
FROM python:3.10-slim

# 2. Set working directory inside the container
WORKDIR /app

# 3. Copy requirements file
COPY requirements.txt .

# 4. Install Python packages
RUN pip install --no-cache-dir -r requirements.txt

# 5. Copy application code
COPY app/ ./app/

# 6. Copy Alembic configuration and migrations
COPY alembic/ ./alembic/
COPY alembic.ini .

# 7. Start FastAPI
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
