from fastapi import APIRouter
from datetime import datetime
import time

from ..models import AnalyzeRequest, AnalyzeResponse
from ..services.input_guard import analyze_input
from ..services.output_guard import validate_output
from ..services.llm_service import generate_response
from ..database import log_analysis

router = APIRouter()

async def run_pipeline(request: AnalyzeRequest) -> AnalyzeResponse:
    # 1. Input Guard
    input_result = await analyze_input(request.text)
    
    llm_result = None
    output_result = None
    fallback_events = []
    
    # 2. LLM Service (only if not blocked)
    if input_result.status != "blocked":
        llm_result, fallback_events = await generate_response(input_result.sanitized_text, request.api_config)
        
        # 3. Output Guard
        output_result = await validate_output(llm_result.response)
        
    # 4. Save to DB
    response = AnalyzeResponse(
        id=0, # placeholder, populated after insert
        timestamp=datetime.utcnow().isoformat() + "Z",
        input_text=request.text,
        input_guard_result=input_result,
        llm_response=llm_result,
        output_guard_result=output_result,
        fallback_events=fallback_events
    )
    
    db_id = await log_analysis(response)
    response.id = db_id
    
    return response

@router.post("/analyze", response_model=AnalyzeResponse)
async def analyze_endpoint(request: AnalyzeRequest):
    return await run_pipeline(request)
