import asyncio
from openai import AsyncOpenAI
from typing import Optional, List, Tuple
from ..config import settings
from ..models import LLMResponse, ApiConfig

async def call_model(client: AsyncOpenAI, model: str, prompt: str, timeout: int) -> str:
    response = await asyncio.wait_for(
        client.chat.completions.create(
            model=model,
            messages=[{"role": "user", "content": prompt}],
            max_tokens=4096,
            temperature=0.7,
            timeout=timeout
        ),
        timeout=timeout
    )
    return response.choices[0].message.content

async def generate_response(prompt: str, api_config: Optional[ApiConfig] = None) -> Tuple[LLMResponse, List[str]]:
    fallback_events = []
    
    # 1. Custom Endpoint
    if api_config and api_config.enabled:
        try:
            cleaned_endpoint = api_config.endpoint.strip().rstrip("/")
            
            # OpenAI API standards: if they didn't include /v1, we should probably add it
            # but only if it's a known service or looks like a base domain.
            # Many providers (Groq, Together, etc) use /v1 at the end.
            if not cleaned_endpoint.endswith("/v1") and not cleaned_endpoint.endswith("/v1/"):
                # Special check for known NIM or standard OpenAI patterns
                if "nvidia" in cleaned_endpoint or "openai" in cleaned_endpoint:
                    cleaned_endpoint += "/v1"
            
            print(f"DEBUG CUSTOM: Base URL: '{cleaned_endpoint}'")
            print(f"DEBUG CUSTOM: Model: '{api_config.model.strip()}'")
            print(f"DEBUG CUSTOM: API Key length: {len(api_config.api_key.strip())}")
            
            custom_client = AsyncOpenAI(
                base_url=cleaned_endpoint,
                api_key=api_config.api_key.strip(),
                timeout=settings.LLM_TIMEOUT
            )
            res = await call_model(custom_client, api_config.model.strip(), prompt, settings.LLM_TIMEOUT)
            return LLMResponse(response=res, source="custom"), fallback_events
        except Exception as e:
            error_msg = f"Custom model failed ({type(e).__name__}): {str(e)}"
            print(f"DEBUG ERROR: {error_msg}")
            fallback_events.append(error_msg)

    # 2. Primary NVIDIA NIM (Qwen3.5)
    try:
        primary_client = AsyncOpenAI(
            base_url=settings.NVIDIA_BASE_URL,
            api_key=settings.NVIDIA_API_KEY
        )
        res = await call_model(primary_client, settings.PRIMARY_MODEL, prompt, settings.LLM_TIMEOUT)
        return LLMResponse(response=res, source="primary"), fallback_events
    except Exception as e:
        fallback_events.append(f"Primary model failed: {repr(e)}")

    # 3. Fallback NVIDIA NIM (Llama-3.1-70B-Instruct)
    try:
        fallback_client = AsyncOpenAI(
            base_url=settings.NVIDIA_BASE_URL,
            api_key=settings.NVIDIA_API_KEY
        )
        res = await call_model(fallback_client, settings.FALLBACK_MODEL, prompt, settings.LLM_TIMEOUT)
        return LLMResponse(response=res, source="fallback"), fallback_events
    except Exception as e:
        fallback_events.append(f"Fallback model failed: {repr(e)}")
        # If everything fails
        return LLMResponse(response="System overloaded or exhausted all API fallbacks. Please try again later.", source="fallback"), fallback_events
