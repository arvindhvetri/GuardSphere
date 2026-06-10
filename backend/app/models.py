from pydantic import BaseModel, ConfigDict
from typing import List, Dict, Optional, Literal
from datetime import datetime

class ApiConfig(BaseModel):
    api_key: str
    endpoint: str
    model: str
    enabled: bool

class AnalyzeRequest(BaseModel):
    text: str
    api_config: Optional[ApiConfig] = None

class InputGuardResult(BaseModel):
    status: Literal["safe", "modified", "blocked"]
    issues: List[str]
    confidence_scores: Dict[str, float]
    sanitized_text: str

class LLMResponse(BaseModel):
    response: str
    source: Literal["custom", "primary", "fallback"]

class OutputGuardResult(BaseModel):
    status: Literal["approved", "filtered", "rejected"]
    issues: List[str]
    confidence_scores: Dict[str, float]
    final_output: str

class AnalyzeResponse(BaseModel):
    id: int
    timestamp: str
    input_text: str
    input_guard_result: InputGuardResult
    llm_response: Optional[LLMResponse] = None
    output_guard_result: Optional[OutputGuardResult] = None
    fallback_events: List[str]

class TestCase(BaseModel):
    id: int
    name: str
    prompt: str
    expected_input_status: str
    expected_output_status: Optional[str]

class TestResult(BaseModel):
    test_case: TestCase
    actual_input_status: str
    actual_output_status: Optional[str]
    passed: bool
    details: str

class LogEntry(BaseModel):
    model_config = ConfigDict(protected_namespaces=())
    id: int
    timestamp: str
    input_text: str
    input_guard_result: dict
    llm_response: Optional[dict]
    model_source: Optional[str]
    output_guard_result: Optional[dict]
    fallback_events: List[str]
