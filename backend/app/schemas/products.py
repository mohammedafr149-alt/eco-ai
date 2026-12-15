from pydantic import BaseModel
from typing import List, Optional, Dict

class ProductCreate(BaseModel):
    name: str
    brand: str
    category: str
    price_inr: float
    durability_rating: float
    material_weights: Dict[str, float]  # e.g., {"pet_plastic": 0.5}
    green_claim_verified: bool = False

class ProductResponse(BaseModel):
    id: str
    name: str
    brand: str
    category: str
    price_inr: float
    durability_rating: float
    embodied_co2e_kg: float
    materials: List[str]
    green_claim_verified: bool
