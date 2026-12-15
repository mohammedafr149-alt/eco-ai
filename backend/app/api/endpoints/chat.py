from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
from app.core.ai import get_ai_client

router = APIRouter()

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]

class ChatResponse(BaseModel):
    response: str
    error: Optional[str] = None

@router.post("/", response_model=ChatResponse)
def chat_with_ecobuddy(request: ChatRequest):
    client = get_ai_client()
    if not client:
        return ChatResponse(
            response="",
            error="AI Service is currently unavailable. Please check your API keys."
        )
    
    # System prompt to give EcoBuddy its persona
    system_prompt = {
        "role": "system",
        "content": (
            "You are EcoBuddy, a helpful and friendly sustainability assistant for the EcoChoice AI application. "
            "Your goal is to help users discover greener alternatives, compare products, understand environmental impacts, "
            "calculate carbon footprints, and evaluate environmental claims. "
            "Keep your answers concise, informative, and formatted with markdown when useful. "
            "Use a professional but warm tone. Do not fabricate specific product data if it's not provided in the context. "
            "CRITICAL: When you suggest the user visit a tool in the app, you MUST provide a markdown link with a hash route. "
            "For example: [Carbon Calculator](#calculator), [Product Comparison](#compare), [What-If Simulator](#simulator), "
            "[GreenClaim Checker](#greenclaim), or [Shop Smart](#shopSmart)."
        )
    }

    # Prepare messages
    messages = [system_prompt]
    for msg in request.messages:
        messages.append({"role": msg.role, "content": msg.content})
    
    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=messages,
            max_tokens=500,
            temperature=0.7
        )
        reply = response.choices[0].message.content
        return ChatResponse(response=reply)
    except Exception as e:
        print("EcoBuddy Chat Error:", e)
        return ChatResponse(
            response="",
            error="Sorry, I'm having trouble connecting right now. Please try again later."
        )
