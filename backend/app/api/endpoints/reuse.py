from fastapi import APIRouter
from app.schemas.ecochoice import CircularOption
from app.core.calculations import evaluate_c_saved
from typing import List

router = APIRouter()

@router.get("/options/{category}", response_model=List[CircularOption])
def get_reuse_options(category: str):
    # Dynamic calculation of C_saved using intelligence index
    
    # Scenario 1: Repairing a damaged cap instead of buying new bottle
    e_new_bottle = 3.8 # typical virgin plastic bottle
    e_repair_cap = 0.2 # manufacturing and shipping a small cap
    delta_l_repair = 2.0 # adds 2 years to lifespan
    
    c_saved_repair = evaluate_c_saved(
        e_new=e_new_bottle, 
        e_repair=e_repair_cap, 
        e_use_old=0.0, 
        e_use_new=0.0, 
        delta_l=delta_l_repair
    )
    
    # Scenario 2: Buying a refurbished bottle
    e_new_steel = 6.15 
    e_refurbish = 1.05
    delta_l_secondhand = 5.0
    
    c_saved_secondhand = evaluate_c_saved(
        e_new=e_new_steel, 
        e_repair=e_refurbish, 
        e_use_old=0.0, 
        e_use_new=0.0, 
        delta_l=delta_l_secondhand
    )

    return [
        CircularOption(
            option_type="repair",
            title="Repair Existing Cap",
            cost_inr=40.0,
            co2e_impact_kg=c_saved_repair,
            recommendation_reason=f"Replacing the seal gasket rather than buying new saves exactly {c_saved_repair} kg of embodied CO₂e!"
        ),
        CircularOption(
            option_type="second_hand",
            title="Certified Pre-Owned",
            cost_inr=250.0,
            co2e_impact_kg=c_saved_secondhand,
            recommendation_reason=f"Purchasing a refurbished steel bottle from a verified seller prevents {c_saved_secondhand} kg of CO₂e emissions."
        )
    ]
