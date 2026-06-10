import aiosqlite
import json
import os
from .models import AnalyzeResponse, InputGuardResult, LLMResponse, OutputGuardResult

DB_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "logs.db")

async def init_db():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    async with aiosqlite.connect(DB_PATH) as db:
        await db.execute("""
            CREATE TABLE IF NOT EXISTS logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                timestamp TEXT,
                input_text TEXT,
                input_guard_result TEXT,
                llm_response TEXT,
                model_source TEXT,
                output_guard_result TEXT,
                fallback_events TEXT
            )
        """)
        await db.commit()

async def log_analysis(response: AnalyzeResponse) -> int:
    async with aiosqlite.connect(DB_PATH) as db:
        cursor = await db.execute(
            """
            INSERT INTO logs (
                timestamp, input_text, input_guard_result, llm_response,
                model_source, output_guard_result, fallback_events
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (
                response.timestamp,
                response.input_text,
                json.dumps(response.input_guard_result.model_dump()) if response.input_guard_result else "{}",
                json.dumps(response.llm_response.model_dump()) if response.llm_response else "{}",
                response.llm_response.source if response.llm_response else None,
                json.dumps(response.output_guard_result.model_dump()) if response.output_guard_result else "{}",
                json.dumps(response.fallback_events)
            )
        )
        await db.commit()
        return cursor.lastrowid

async def get_logs(limit: int = 50, offset: int = 0):
    async with aiosqlite.connect(DB_PATH) as db:
        db.row_factory = aiosqlite.Row
        async with db.execute("SELECT * FROM logs ORDER BY id DESC LIMIT ? OFFSET ?", (limit, offset)) as cursor:
            rows = await cursor.fetchall()
            return [dict(row) for row in rows]
