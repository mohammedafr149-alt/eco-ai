from app.core.lca_data import EMISSION_FACTORS

def calculate_e_new(materials_weights: dict) -> float:
    """
    Calculate E_new (Embodied Carbon Footprint of new product)
    Formula: EmissionsCO2e = sum(Activity Data_i * Emission Factor_i * GWP_i)
    """
    total_co2e = 0.0
    for material, weight in materials_weights.items():
        if material in EMISSION_FACTORS:
            ref = EMISSION_FACTORS[material]
            total_co2e += weight * ref["factor"] * ref["gwp"]
    return total_co2e

def evaluate_c_saved(e_new: float, e_repair: float, e_use_old: float, e_use_new: float, delta_l: float) -> float:
    """
    Buy-vs-Reuse Net Impact Index (C_saved)
    Formula: C_saved = E_new - E_repair + (E_use_old - E_use_new) * Delta_L
    
    Where:
    e_new: Embodied carbon footprint of a new product.
    e_repair: Total carbon footprint cost of repair or refurbishment operations.
    e_use_old: Per-year active energy/carbon consumption for existing product.
    e_use_new: Per-year active energy/carbon consumption for new product.
    delta_l: Projected lifespan extension in years achieved via repair.
    """
    c_saved = e_new - e_repair + ((e_use_old - e_use_new) * delta_l)
    return round(c_saved, 3)
