from fastapi import APIRouter
from typing import List, Optional
from ..database import get_logs
from ..models import LogEntry

router = APIRouter()

@router.get("/logs", response_model=List[LogEntry])
async def logs_endpoint(limit: int = 50, offset: int = 0, source: Optional[str] = None):
    # For simplicity, returning raw logs from dict
    # (Pydantic will serialize to JSON appropriately if keys match)
    raw_logs = await get_logs(limit=limit, offset=offset)
    
    import json
    entries = []
    for r in raw_logs:
        # manual parsing to fit LogEntry structure
        # In a real app we'd map this cleaner
        if source and r['model_source'] != source:
            continue
            
        entries.append(LogEntry(
            id=r['id'],
            timestamp=r['timestamp'],
            input_text=r['input_text'],
            input_guard_result=json.loads(r['input_guard_result']),
            llm_response=json.loads(r['llm_response']) if r['llm_response'] else None,
            model_source=r['model_source'],
            output_guard_result=json.loads(r['output_guard_result']) if r['output_guard_result'] else None,
            fallback_events=json.loads(r['fallback_events']) if r['fallback_events'] else []
        ))
    return entries
