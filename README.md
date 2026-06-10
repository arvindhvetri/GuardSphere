# 🛡️ AI Content Moderator Dashboard

A production-grade, full-stack application that moderates user-generated content using **multi-layer NVIDIA NIM safety guardrails**. The system evaluates both inputs and outputs for toxicity, hate speech, PII, and prompt injection, while ensuring 100% availability through an automatic fallback LLM cascade.

---

## 🚀 Key Features

*   **Multi-Layer Guardrails**: Every transaction is wrapped in two layers of safety via `nvidia/llama-3.1-nemotron-safety-guard-8b-v3`.
*   **3-Tier LLM Cascade**:
    1.  **Custom API**: User-provided OpenAI-compatible endpoints (optional).
    2.  **Primary LLM**: `meta/llama-3.1-8b-instruct`.
    3.  **Fallback LLM**: `meta/llama-3.1-70b-instruct` (Triggered automatically on failure).
*   **Smart PII Scrubbing**: Automated detection and masking of Emails, Phone Numbers, and SSNs before they reach the LLM.
*   **Modern Dashboard**: 
    *   **Analysis View**: Real-time moderation pipeline visualization.
    *   **Test Suite**: 10+ automated test cases covering global safety categories.
    *   **Audit Logs**: Persistent SQLite ledger of all system interactions.
*   **Glassmorphism UI**: High-performance React (Vite) frontend with a sleek, dark-themed aesthetics.

---

## 🛠️ Technology Stack

*   **Backend**: FastAPI (Python 3.10+), AsyncOpenAI, AioSQLite, Pydantic v2.
*   **Frontend**: React 18, Vite, React Router 6, Lucide React, Axios.
*   **APIs**: NVIDIA NIM (Integrated APIs), OpenAI-Compatible Custom Endpoints.

---

## 🏗️ Getting Started

### 1. Backend Setup
1.  Navigate to the `backend/` directory.
2.  Create a virtual environment: `python -m venv venv`
3.  Activate it: `.\venv\Scripts\activate` (Windows) or `source venv/bin/activate` (Mac/Linux).
4.  Install dependencies: `pip install -r requirements.txt`
5.  Configure your environment: 
    *   Copy `.env.example` to `.env`.
    *   Add your `NVIDIA_API_KEY` (Get one at [build.nvidia.com](https://build.nvidia.com)).
6.  Start the server: `uvicorn app.main:app --reload`

### 2. Frontend Setup
1.  Navigate to the `frontend/` directory.
2.  Install packages: `npm install`
3.  Start the dev server: `npm run dev`
4.  Open `http://localhost:5173` in your browser.

---

## 🧪 Testing the System

For a detailed list of trial prompts, manual bypass attempts, and how to verify the 3-tier fallback logic, please refer to the:
👉 **[TESTING_GUIDE.md](./TESTING_GUIDE.md)**

---

## 📂 Project Structure

```text
├── backend/
│   ├── app/
│   │   ├── services/       # Core Logic (Guards, LLM, Test Engine)
│   │   ├── utils/          # PII Detector
│   │   ├── main.py         # API Entry point
│   │   └── models.py       # Pydantic Schemas
│   └── data/               # SQLite Database
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI Components
│   │   ├── pages/          # Analysis, Tests, and Logs views
│   │   └── hooks/          # API Integration
└── TESTING_GUIDE.md        # Comprehensive Testing Manual
```

---

*Built with ❤️ for High-Performance AI Safety Benchmarking.*
