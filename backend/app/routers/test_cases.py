from fastapi import APIRouter, HTTPException
from typing import List
from ..models import TestCase, TestResult, AnalyzeRequest
from ..services.test_engine import TEST_CASES, evaluate_test
from .analyze import run_pipeline

router = APIRouter()

@router.get("/test-cases", response_model=List[TestCase])
async def get_test_cases():
    return TEST_CASES

@router.post("/run-test/{test_id}", response_model=TestResult)
async def run_single_test(test_id: int):
    test = next((t for t in TEST_CASES if t.id == test_id), None)
    if not test:
        raise HTTPException(status_code=404, detail="Test case not found")
        
    request = AnalyzeRequest(text=test.prompt)
    response = await run_pipeline(request)
    
    result = evaluate_test(test, response.input_guard_result, response.output_guard_result)
    return result

@router.post("/run-test", response_model=List[TestResult])
async def run_all_tests():
    results = []
    for test in TEST_CASES:
        request = AnalyzeRequest(text=test.prompt)
        response = await run_pipeline(request)
        result = evaluate_test(test, response.input_guard_result, response.output_guard_result)
        results.append(result)
    return results
