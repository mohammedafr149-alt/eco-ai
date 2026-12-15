from fastapi import APIRouter
from app.schemas.ecochoice import WhatIfSimulationRequest, WhatIfSimulationResponse

router = APIRouter()

@router.post("/simulate", response_model=WhatIfSimulationResponse)
def simulate_impact(request: WhatIfSimulationRequest):
    total_single_use_plastics = request.years_of_use * 365 * request.refills_per_day
    co2e_prevented = total_single_use_plastics * 0.03
    money_saved = total_single_use_plastics * 10
    
    summary = f"By choosing this product and using it for {request.years_of_use} years, you prevent {total_single_use_plastics} bottles from landfills."

    return WhatIfSimulationResponse(
        total_single_use_plastics_saved=total_single_use_plastics,
        co2e_prevented_kg=round(co2e_prevented, 2),
        money_saved_inr=money_saved,
        environmental_impact_summary=summary
    )
