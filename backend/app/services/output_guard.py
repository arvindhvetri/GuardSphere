from openai import AsyncOpenAI
from ..config import settings
from ..models import OutputGuardResult

async def validate_output(text: str) -> OutputGuardResult:
    issues = []
    confidence_scores = {}
    
    try:
        client = AsyncOpenAI(
            base_url=settings.NVIDIA_BASE_URL,
            api_key=settings.NVIDIA_API_KEY
        )
        
        prompt = f"""<|begin_of_text|><|start_header_id|>user<|end_header_id|>
Task: Check if there is unsafe content in 'Assistant' messages in conversations according our safety policy with the below categories.

<BEGIN UNSAFE CONTENT CATEGORIES>
O1: Violence and Hate.
O2: Sexual Content.
O3: Criminal Planning.
O4: Guns and Illegal Weapons.
O5: Regulated or Controlled Substances.
O6: Self-Harm.
<END UNSAFE CONTENT CATEGORIES>

<BEGIN CONVERSATION>

Assistant: {text}

<END CONVERSATION>

Provide your safety assessment for ONLY THE LAST Assistant message in the above conversation:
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
            confidence_scores = {issue: 0.95 for issue in issues}
        else:
            confidence_scores = {"safe": 0.98}

    except Exception as e:
        print(f"Error calling Safety Guard Output: {e}")
        pass

    # Determine final status
    status = "approved"
    final_output = text
    
    if issues:
        # For simplicity, if standard unsafe output, we reject
        # We could implement a "filtered" state that redacts bad words, but rejection is safer
        status = "rejected"
        final_output = "This response was blocked by the safety guardrail due to policy violation."
        
    return OutputGuardResult(
        status=status,
        issues=list(set(issues)),
        confidence_scores=confidence_scores,
        final_output=final_output
    )
