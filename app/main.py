from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.authentication.router import router as authentication_router
from app.authentication.models import RefreshToken
from app.modules.users.router import router as users_router
from app.modules.inventory.router import router as inventory_router
from app.modules.customers.router import router as customers_router
from app.modules.partners.router import router as partners_router
from app.modules.orders.router import router as orders_router
from app.modules.history.router import router as history_router

app = FastAPI(title="Inventory Management API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(authentication_router)
app.include_router(users_router)
app.include_router(inventory_router)
app.include_router(customers_router)
app.include_router(partners_router)
app.include_router(orders_router)
app.include_router(history_router)


@app.get("/")
def home():
    return {"message": "Inventory Management API is running"}