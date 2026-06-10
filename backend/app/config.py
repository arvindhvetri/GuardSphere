from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    NVIDIA_API_KEY: str = ""
    NVIDIA_BASE_URL: str = "https://integrate.api.nvidia.com/v1"
    
    SAFETY_MODEL: str = "nvidia/llama-3.1-nemotron-safety-guard-8b-v3"
    PRIMARY_MODEL: str = "meta/llama-3.1-8b-instruct"
    FALLBACK_MODEL: str = "meta/llama-3.1-70b-instruct"
    
    LLM_TIMEOUT: int = 300
    GUARD_TIMEOUT: int = 15

    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()
