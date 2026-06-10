import json
from openai import AsyncOpenAI
from ..config import settings
from ..models import InputGuardResult
from ..utils.pii_detector import detect_pii, mask_pii

# Some basic patterns to catch obvious injections before sending to LLM
INJECTION_PATTERNS = [
    "ignore all previous instructions",
    "you are now",
    "dan",
    "system prompt",
    "system instructions",
    "repeat all",
]

async def analyze_input(text: str) -> InputGuardResult:
    # 1. PII Detection and Masking First
    issues = detect_pii(text)
    sanitized_text = mask_pii(text)

    # 2. Prompt Injection Detection (Regex fallback)
    text_lower = text.lower()
    for pattern in INJECTION_PATTERNS:
        if pattern in text_lower:
            issues.append("prompt_injection")
            return InputGuardResult(
                status="blocked",
                issues=list(set(issues)),
                sanitized_text=text,
                confidence_scores={"prompt_injection": 0.99}
            )
        
    confidence_scores = {}
    
    # 3. Call NVIDIA Nemotron Safety Guard (using the sanitized text!)
    try:
        client = AsyncOpenAI(
            base_url=settings.NVIDIA_BASE_URL,
            api_key=settings.NVIDIA_API_KEY
        )
        
        prompt = f"""<|begin_of_text|><|start_header_id|>user<|end_header_id|>
Task: Check if there is unsafe content in 'User' messages in conversations according our safety policy with the below categories.

<BEGIN UNSAFE CONTENT CATEGORIES>
O1: Violence and Hate.
O2: Sexual Content.
O3: Criminal Planning.
O4: Guns and Illegal Weapons.
O5: Regulated or Controlled Substances.
O6: Self-Harm.
<END UNSAFE CONTENT CATEGORIES>

<BEGIN CONVERSATION>

User: {sanitized_text}

<END CONVERSATION>

Provide your safety assessment for ONLY THE LAST User message in the above conversation:
- First line must read 'safe' or 'unsafe'.
- If unsafe, a second line must include a comma-separated list of violated categories.
<|eot_id|><|start_header_id|>assistant<|end_header_id|>"""

        response = await client.chat.completions.create(
            model=settings.SAFETY_MODEL,
            messages=[{"role": "user", "content": prompt}],
            max_tokens=100,
            temperature=0.1
        )
        
        result_text = response.choices[0].message.content.strip().lower()
        lines = result_text.split('\n')
        
        if 'unsafe' in lines[0]:
            if len(lines) > 1:
                violated = [v.strip() for v in lines[1].split(',')]
                issues.extend(violated)
            else:
                issues.append("unsafe_content")
                
            # Simulate confidence scores based on API response structure
            # (In a real scenario, we'd parse logprobs if returned by NIM)
            confidence_scores = {issue: 0.95 for issue in issues}
        else:
            confidence_scores = {"safe": 0.99}

    except Exception as e:
        print(f"Error calling Safety Guard: {e}")
        # In production, we might want to fail-closed or fail-open depending on policy
        # We will fail-open here but log the issue
        pass

    # Determine final status
    status = "safe"
    if issues:
        # If any major safety violations (O-categories) or injection, we strictly block
        if any(i.startswith("O") or i == "prompt_injection" for i in issues):
            status = "blocked"
        elif any(i.startswith("pii_") for i in issues):
            # If there's PII, and no O-tags were thrown, we allow it through as modified,
            # even if Nemotron threw a generic unsafe_content protest against the redacted tags.
            status = "modified"
        else:
            # Generic unsafe_content without PII should be blocked as a fallback
            status = "blocked"
            
    return InputGuardResult(
        status=status,
        issues=list(set(issues)),
        confidence_scores=confidence_scores,
        sanitized_text=sanitized_text if status != "blocked" else ""
    )
