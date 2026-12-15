# Baseline LCA (Life Cycle Assessment) Reference Data
# Emission factors are in kg CO2e per kg of material
EMISSION_FACTORS = {
    "stainless_steel": {
        "factor": 6.15, 
        "gwp": 1.0, 
        "description": "Virgin stainless steel production"
    },
    "recycled_steel": {
        "factor": 1.75,
        "gwp": 1.0,
        "description": "Recycled stainless steel"
    },
    "pet_plastic": {
        "factor": 2.9,
        "gwp": 1.0,
        "description": "Virgin PET plastic"
    },
    "aluminum": {
        "factor": 11.5,
        "gwp": 1.0,
        "description": "Virgin aluminum production"
    },
    "recycled_aluminum": {
        "factor": 1.7,
        "gwp": 1.0,
        "description": "Recycled aluminum"
    }
}
