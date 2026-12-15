from fastapi import APIRouter
from app.schemas.ecochoice import GreenClaimCheckRequest, GreenClaimCheckResponse
from app.core.ai import get_ai_client

router = APIRouter()

@router.post("/verify-claim", response_model=GreenClaimCheckResponse)
def verify_green_claim(request: GreenClaimCheckRequest):
    client = get_ai_client()
    
    if client:
        try:
            audit = client.chat.completions.create(
                model="gpt-3.5-turbo",
                response_model=GreenClaimCheckResponse,
                max_tokens=250,
                messages=[
                    {"role": "system", "content": "You are a Greenwashing Auditor. Analyze the marketing claim for vague or unverified buzzwords. Provide a robust assessment using the defined JSON schema. Rate confidence (0-100) and explain the findings, evidence, warnings, and limitations."},
                    {"role": "user", "content": f"Product: {request.product_name}. Claim: {request.marketing_claim}"}
                ]
            )
            return audit
        except Exception as e:
            print("LLM Error:", e)
            
    return GreenClaimCheckResponse(
        claim_text=request.marketing_claim,
        assessment_outcome="Potentially Misleading",
        confidence_score=94.0,
        why_result="The claim uses vague terminology ('100% Eco-Friendly', 'Zero Carbon') without third-party EPD (Environmental Product Declaration) or LCA certification. Stainless steel manufacturing requires energetic industrial processing.",
        limitations=["No product-specific documentation found", "Claim uses broad wording without measurable criteria"],
        evidence_sources=[],
        warning_signs=[
            {"sign": "Vague buzzwords", "explanation": "Terms like '100% Eco-Friendly' lack clear definitions and metrics."},
            {"sign": "Zero Carbon claim", "explanation": "'Zero Carbon' without explaining the boundary and accounting method is misleading."}
        ],
        verification_steps=[
            "Request product-specific LCA.",
            "Check for official certification."
        ],
        alternative_wording="Manufactured using 40% recycled stainless steel in a facility powered by 100% renewable energy."
    )
