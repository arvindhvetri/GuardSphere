from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import init_db
from .routers import analyze, logs, test_cases

app = FastAPI(title="AI Content Moderator API")

# Allow all origins for local dev
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    await init_db()

app.include_router(analyze.router, prefix="/api", tags=["Analysis"])
app.include_router(logs.router, prefix="/api", tags=["Logs"])
app.include_router(test_cases.router, prefix="/api", tags=["Test Cases"])

@app.get("/health")
def health_check():
    return {"status": "ok"}
