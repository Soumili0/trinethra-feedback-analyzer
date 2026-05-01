# Trinethra Supervisor Feedback Analyzer

AI-assisted supervisor transcript analyzer using Ollama + Express + React.

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- LLM: Ollama (llama3.2 recommended)

## Features
- Paste supervisor transcript
- Run local AI analysis using Ollama
- Extract:
  - Evidence
  - Rubric score
  - KPI mapping
  - Gap analysis
  - Follow-up questions
- Psychology intern friendly UI
- Confidence + disclaimer to avoid blind AI trust

---

# Setup

## 1. Install Ollama
Download:
https://ollama.com

Pull model:

```bash
ollama pull llama3.2
```

Test:

```bash
ollama run llama3.2 "hello"
```

---

## 2. Backend Setup

```bash
cd backend
npm install
npm run dev
```

Runs on:
http://localhost:5000

---

## 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Runs on:
http://localhost:5173

---

# Architecture

React frontend sends transcript to Express backend.

Backend:
- loads rubric + KPI data
- builds structured prompt
- calls Ollama local API
- parses JSON response
- returns structured analysis

Ollama runs locally on:
http://localhost:11434

---

# Design Challenges Tackled

## 1. Structured Output Reliability
Used:
- strict JSON schema prompt
- fallback regex JSON extraction
- parse validation

## 2. Showing Uncertainty
UI clearly labels:
- "AI Suggested Score"
- confidence level
- editable/review-first workflow messaging

## 3. Evidence Linking
Every evidence quote includes:
- signal
- dimension
- interpretation

---

# Improvements With More Time
- Editable evidence cards
- Transcript + analysis side-by-side
- Highlight transcript spans
- Multi-model comparison
- Save analysis history
- Confidence scoring using multiple passes
