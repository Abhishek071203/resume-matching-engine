from fastapi import APIRouter

from data.job_descriptions import JOB_DESCRIPTIONS
from data.resumes import RESUMES

from services.normalizer import normalize_skills
from services.ranking import (
    build_jd_vector,
    compute_rankings
)
from services.tfidf import compute_tfidf_vectors
from services.vocabulary import build_vocabulary

router = APIRouter()

normalized_resumes = []

for resume in RESUMES:
    normalized_resumes.append({
        "id": resume["id"],
        "name": resume["name"],
        "normalized_skills": normalize_skills(
            resume["skills"]
        )
    })

VOCABULARY = build_vocabulary(RESUMES)

TFIDF_VECTORS = compute_tfidf_vectors(
    normalized_resumes,
    VOCABULARY
)

JOB_VECTORS = {}

for job in JOB_DESCRIPTIONS:
    combined_skills = (
        job["required_skills"] +
        job["preferred_skills"]
    )

    JOB_VECTORS[job["id"]] = build_jd_vector(
        combined_skills,
        VOCABULARY
    )

MATCH_RESULTS = compute_rankings(
    JOB_DESCRIPTIONS,
    VOCABULARY,
    TFIDF_VECTORS
)


@router.get("/health")
def health():
    return {
        "status": "healthy"
    }


@router.get("/vocabulary")
def get_vocabulary():
    return {
        "vocabulary": VOCABULARY
    }


@router.get("/resumes/normalized")
def get_normalized_resumes():
    return normalized_resumes


@router.get("/tfidf")
def get_tfidf_vectors():
    return TFIDF_VECTORS


@router.get("/jobs/vectors")
def get_job_vectors():
    return JOB_VECTORS


@router.get("/matches")
def get_matches():
    return MATCH_RESULTS


@router.get("/matches/{jd_id}")
def get_match_by_jd(jd_id: str):
    return {
        jd_id: MATCH_RESULTS.get(jd_id, [])
    }