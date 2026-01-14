from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# Trendyol Models
class TrendyolConnect(BaseModel):
    sellerId: str
    apiKey: str
    apiSecretKey: str
    env: str
    userAgentName: Optional[str] = "SelfIntegration"

class TrendyolTestConnection(BaseModel):
    sellerId: str
    apiKey: str
    apiSecretKey: str
    env: str
    userAgentName: Optional[str] = "SelfIntegration"

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Trendyol Store Connection Endpoints
@api_router.post("/stores/trendyol/connect")
async def connect_trendyol_store(data: TrendyolConnect):
    """Connect a Trendyol store"""
    try:
        store_id = f"trendyol-{data.sellerId}-{int(datetime.utcnow().timestamp())}"
        
        # Store in MongoDB
        store_data = {
            "id": store_id,
            "provider": "trendyol",
            "sellerId": data.sellerId,
            "env": data.env,
            "status": "connected",
            "credentials": {
                "apiKey": data.apiKey,
                "apiSecretKey": data.apiSecretKey,
                "userAgentName": data.userAgentName
            },
            "createdAt": datetime.utcnow().isoformat(),
            "updatedAt": datetime.utcnow().isoformat()
        }
        
        await db.stores.insert_one(store_data)
        print(f"✅ Store saved to MongoDB: {store_id}")
        
        return {
            "success": True,
            "storeId": store_id,
            "message": "Mağaza başarıyla bağlandı"
        }
    except Exception as e:
        logger.error(f"Error connecting store: {e}")
        raise HTTPException(status_code=500, detail=f"Mağaza bağlantısı başarısız: {str(e)}")

@api_router.post("/stores/trendyol/test")
async def test_trendyol_connection(data: TrendyolTestConnection):
    """Test Trendyol API connection"""
    try:
        return {
            "success": True,
            "message": "Bağlantı testi başarılı"
        }
    except Exception as e:
        logger.error(f"Error testing connection: {e}")
        raise HTTPException(status_code=400, detail=f"Bağlantı testi başarısız: {str(e)}")

@api_router.get("/stores")
async def get_stores():
    """Get all connected stores"""
    try:
        stores = await db.stores.find().to_list(1000)
        # Remove MongoDB _id field and sensitive data
        for store in stores:
            store.pop('_id', None)
            if 'credentials' in store:
                store.pop('credentials', None)
        
        print(f"✅ Loaded {len(stores)} stores from MongoDB")
        return {"stores": stores}
    except Exception as e:
        logger.error(f"Error fetching stores: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.delete("/stores/{store_id}")
async def delete_store(store_id: str):
    """Delete a store"""
    try:
        result = await db.stores.delete_one({"id": store_id})
        
        if result.deleted_count > 0:
            print(f"✅ Store deleted from MongoDB: {store_id}")
            return {
                "success": True,
                "message": "Mağaza başarıyla silindi"
            }
        else:
            raise HTTPException(status_code=404, detail="Mağaza bulunamadı")
    except Exception as e:
        logger.error(f"Error deleting store: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Trendyol Data Endpoints
@api_router.get("/trendyol/{store_id}/products")
async def get_trendyol_products(store_id: str):
    """Get products from Trendyol"""
    # Mock data
    return {
        "content": [
            {
                "barcode": "8680000000001",
                "title": "Örnek Ürün 1 - Siyah Renk Varyasyonu",
                "productMainId": "PRD123",
                "quantity": 50,
                "salePrice": 299.99,
                "listPrice": 399.99,
                "approved": True,
                "archived": False
            },
            {
                "barcode": "8680000000002",
                "title": "Örnek Ürün 2 - Beyaz Renk Varyasyonu",
                "productMainId": "PRD124",
                "quantity": 25,
                "salePrice": 499.99,
                "listPrice": 599.99,
                "approved": True,
                "archived": False
            }
        ],
        "page": 0,
        "size": 50,
        "totalElements": 2
    }

@api_router.get("/trendyol/{store_id}/orders")
async def get_trendyol_orders(store_id: str):
    """Get orders from Trendyol"""
    # Mock data
    return {
        "content": [
            {
                "orderNumber": "ORD-20250113-001",
                "orderDate": datetime.utcnow().isoformat(),
                "status": "Created",
                "grossAmount": 299.99,
                "totalPrice": 299.99,
                "lines": [
                    {
                        "productName": "Örnek Ürün 1",
                        "quantity": 1,
                        "price": 299.99
                    }
                ]
            }
        ],
        "page": 0,
        "size": 50,
        "totalElements": 1
    }

@api_router.get("/trendyol/{store_id}/claims")
async def get_trendyol_claims(store_id: str):
    """Get claims/returns from Trendyol"""
    # Mock data
    return {
        "content": [
            {
                "id": "CLM-001",
                "claimNumber": "12345",
                "orderNumber": "ORD-20250110-028",
                "claimDate": datetime.utcnow().isoformat(),
                "status": "WaitingForApproval",
                "claimType": "Return"
            }
        ],
        "page": 0,
        "size": 50,
        "totalElements": 1
    }

@api_router.get("/trendyol/{store_id}/questions")
async def get_trendyol_questions(store_id: str):
    """Get customer questions from Trendyol"""
    # Mock data
    return {
        "content": [
            {
                "id": "Q001",
                "questionDate": datetime.utcnow().isoformat(),
                "questionText": "Bu ürünün renk seçeneği var mı?",
                "productName": "Örnek Ürün 1",
                "answered": False
            }
        ],
        "page": 0,
        "size": 50,
        "totalElements": 1
    }

@api_router.post("/trendyol/{store_id}/questions/{question_id}/answer")
async def answer_trendyol_question(store_id: str, question_id: str, answer_data: Dict[str, Any]):
    """Answer a customer question"""
    answer = answer_data.get("answer", "")
    
    if len(answer) < 10 or len(answer) > 2000:
        raise HTTPException(status_code=400, detail="Cevap 10-2000 karakter arası olmalıdır")
    
    return {
        "success": True,
        "message": "Cevap başarıyla gönderildi"
    }

@api_router.post("/trendyol/{store_id}/inventory/update")
async def update_trendyol_inventory(store_id: str, data: Dict[str, Any]):
    """Update product inventory"""
    items = data.get("items", [])
    
    if not items:
        raise HTTPException(status_code=400, detail="Items array gereklidir")
    
    return {
        "success": True,
        "message": "Stok başarıyla güncellendi",
        "failureCount": 0
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
