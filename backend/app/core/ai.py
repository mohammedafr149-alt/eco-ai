import instructor
from openai import OpenAI
from app.core.config import settings

def get_ai_client():
    if not settings.OPENAI_API_KEY or settings.OPENAI_API_KEY == "your_openai_api_key_here":
        return None
    try:
        client = instructor.from_openai(OpenAI(api_key=settings.OPENAI_API_KEY))
        return client
    except Exception as e:
        print(f"Failed to initialize OpenAI client: {e}")
        return None
