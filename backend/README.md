# Resume Matching Engine Backend

Production-grade FastAPI backend for Resume Matching Engine.

---

# Features

- Manual TF-IDF
- Manual Cosine Similarity
- Skill normalization
- Alias mapping
- Deterministic ranking
- Top 3 candidate matching
- Fully modular architecture
- Debugging utilities
- No sklearn
- No numpy
- No pandas
- No external ML libraries

---

# Installation

## 1. Create virtual environment

python -m venv venv

## 2. Activate environment

### Windows

venv\Scripts\activate

### Mac/Linux

source venv/bin/activate

---

# Install dependencies

pip install fastapi uvicorn

---

# Run Server

uvicorn app:app --reload

---

# API Endpoints

## Health

GET /health

## Vocabulary

GET /vocabulary

## Normalized Resumes

GET /resumes/normalized

## TF-IDF Vectors

GET /tfidf

## Job Vectors

GET /jobs/vectors

## All Matches

GET /matches

## Single JD Match

GET /matches/JD-1

---

# Example Match Response

{
    "JD-1": [
        {
            "candidate": "Sneha Patel",
            "score": 0.68
        },
        {
            "candidate": "Karan Mehta",
            "score": 0.52
        },
        {
            "candidate": "Arjun Sharma",
            "score": 0.49
        }
    ]
}

---

# Architecture

services/
- normalization
- vocabulary
- tfidf
- similarity
- ranking

routes/
- API endpoints

models/
- response schemas

utils/
- helper utilities

data/
- resumes
- jobs
- aliases

---

# Constraints Followed

- No LangChain
- No LangGraph
- No sklearn
- No numpy
- No pandas
- No scipy
- No sentence-transformers
- Manual TF-IDF
- Manual cosine similarity
- Deterministic ranking
- Immutable vocabulary
- Exact alias preservation