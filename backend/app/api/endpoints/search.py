from fastapi import APIRouter
from app.schemas.ecochoice import ProductNeedQuery, NeedRecommendationResponse, ProductCard
from app.core.ai import get_ai_client
from pydantic import BaseModel

router = APIRouter()

class ExtractedIntent(BaseModel):
    category: str
    max_budget_inr: float

@router.post("/search", response_model=NeedRecommendationResponse)
def search_products(query: ProductNeedQuery):
    client = get_ai_client()
    
    category = "water_bottle"
    max_budget = query.max_budget_inr if query.max_budget_inr else 500.0
    
    if client:
        try:
            extracted = client.chat.completions.create(
                model="gpt-3.5-turbo",
                response_model=ExtractedIntent,
                max_tokens=100,
                messages=[
                    {"role": "system", "content": "Extract the product category and maximum budget in INR from the user need. Be extremely fast and concise."},
                    {"role": "user", "content": query.user_need}
                ]
            )
            category = extracted.category
            max_budget = extracted.max_budget_inr
        except Exception as e:
            print("LLM Error:", e)

    products = [
        ProductCard(
            id="1", name="EcoSteel Insulated Bottle", brand="EcoBrand", price_inr=499.0,
            durability_rating=9.2, embodied_co2e_kg=1.2, materials=["Recycled Steel"], green_claim_verified=True
        ),
        ProductCard(
            id="2", name="Standard Poly Bottle", brand="Generic", price_inr=299.0,
            durability_rating=5.1, embodied_co2e_kg=3.8, materials=["Plastic"], green_claim_verified=False
        ),
        ProductCard(
            id="3", name="Budget Single Flask", brand="ValueMakers", price_inr=199.0,
            durability_rating=3.5, embodied_co2e_kg=5.1, materials=["Aluminum"], green_claim_verified=False
        )
    ]
    
    filtered_products = [p for p in products if p.price_inr <= max_budget]

    return NeedRecommendationResponse(
        user_need=query.user_need,
        top_products=filtered_products,
        circular_alternatives=[],
        ai_verdict=f"We found {len(filtered_products)} products matching your '{category}' need under ₹{max_budget}."
    )
