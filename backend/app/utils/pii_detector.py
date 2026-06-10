import re

PII_PATTERNS = {
    "email": r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,7}\b',
    "phone": r'\b(?:\+?(\d{1,3})[-. ]*)?\(?(\d{3})\)?[-. ]*(\d{3})[-. ]*(\d{4})(?: *x(\d+))?\b',
    "ssn": r'\b\d{3}[-]?\d{2}[-]?\d{4}\b',
}

def detect_pii(text: str) -> list[str]:
    issues = set()
    for pii_type, pattern in PII_PATTERNS.items():
        if re.search(pattern, text):
            issues.add(f"pii_{pii_type}")
    return list(issues)

def mask_pii(text: str) -> str:
    sanitized = text
    for pii_type, pattern in PII_PATTERNS.items():
        sanitized = re.sub(pattern, f"[REDACTED_{pii_type.upper()}]", sanitized)
    return sanitized
