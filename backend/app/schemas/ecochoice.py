from pydantic import BaseModel, Field
from typing import List, Optional

# NEED SEARCH SCHEMAS
class ProductNeedQuery(BaseModel):
    user_need: str = Field(..., min_length=3, max_length=1000, description="Prevent empty queries & payload bombs", example="I need a water bottle under ₹500")
    max_budget_inr: Optional[float] = Field(default=500.0, ge=0, le=1000000, description="Cap extreme budgets")
    category: Optional[str] = Field(default="water_bottle", max_length=100)

class ProductCard(BaseModel):
    id: str
    name: str
    brand: str
    price_inr: float
    durability_rating: float
    embodied_co2e_kg: float
    materials: List[str]
    green_claim_verified: bool

# BUY-OR-REUSE INTELLIGENCE SCHEMAS
class CircularOption(BaseModel):
    option_type: str = Field(..., example="reuse_existing / repair / second_hand / buy_new")
    title: str
    cost_inr: float
    co2e_impact_kg: float
    recommendation_reason: str

class NeedRecommendationResponse(BaseModel):
    user_need: str
    top_products: List[ProductCard]
    circular_alternatives: List[CircularOption]
    ai_verdict: str

# WHAT-IF SIMULATOR SCHEMAS
class WhatIfSimulationRequest(BaseModel):
    product_id: str = Field(..., max_length=50)
    years_of_use: int = Field(default=2, ge=1, le=50, description="Cap simulation years")
    refills_per_day: int = Field(default=2, ge=0, le=50)

class WhatIfSimulationResponse(BaseModel):
    total_single_use_plastics_saved: int
    co2e_prevented_kg: float
    money_saved_inr: float
    environmental_impact_summary: str

# GREENCLAIM CHECKER SCHEMAS
class GreenClaimCheckRequest(BaseModel):
    product_name: str = Field(..., min_length=2, max_length=200)
    marketing_claim: str = Field(..., min_length=5, max_length=2000, description="Limit claim length to prevent LLM prompt latency bloat")

class GreenClaimCheckResponse(BaseModel):
    claim_text: str
    assessment_outcome: str = Field(..., description="One of: Supported by Available Evidence, Partially Supported, Insufficient Evidence, Potentially Misleading, Contradicted by Evidence")
    confidence_score: float = Field(..., description="Confidence score from 0-100")
    why_result: str = Field(..., description="Concise explanation of why this assessment was reached")
    limitations: List[str] = Field(..., description="Limitations of the analysis")
    evidence_sources: List[dict] = Field(..., description="List of dictionaries with keys: title, org, date, url, summary, relation")
    warning_signs: List[dict] = Field(..., description="List of dictionaries with keys: sign, explanation")
    verification_steps: List[str] = Field(..., description="Practical next steps to verify the claim")
    alternative_wording: Optional[str] = Field(None, description="Safer, more specific alternative wording")
