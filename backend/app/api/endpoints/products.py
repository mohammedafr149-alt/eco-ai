from fastapi import APIRouter, HTTPException
from app.schemas.products import ProductCreate, ProductResponse
from app.core.calculations import calculate_e_new
import uuid

router = APIRouter()

# In-memory mock DB for CRUD operations to work universally
MOCK_PRODUCTS_DB = {}

@router.post("/", response_model=ProductResponse)
def create_product(product: ProductCreate):
    # Calculate E_new using the mathematical LCA formula
    e_new = calculate_e_new(product.material_weights)
    
    prod_id = str(uuid.uuid4())
    materials_list = list(product.material_weights.keys())
    
    new_product = ProductResponse(
        id=prod_id,
        name=product.name,
        brand=product.brand,
        category=product.category,
        price_inr=product.price_inr,
        durability_rating=product.durability_rating,
        embodied_co2e_kg=round(e_new, 3),
        materials=materials_list,
        green_claim_verified=product.green_claim_verified
    )
    
    MOCK_PRODUCTS_DB[prod_id] = new_product
    return new_product

@router.get("/{product_id}", response_model=ProductResponse)
def get_product(product_id: str):
    prod = MOCK_PRODUCTS_DB.get(product_id)
    if not prod:
        raise HTTPException(status_code=404, detail="Product not found")
    return prod

@router.delete("/{product_id}")
def delete_product(product_id: str):
    if product_id in MOCK_PRODUCTS_DB:
        del MOCK_PRODUCTS_DB[product_id]
        return {"status": "deleted"}
    raise HTTPException(status_code=404, detail="Product not found")
