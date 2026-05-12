from typing import Dict, List

from services.normalizer import normalize_skill
from services.similarity import cosine_similarity
from utils.helpers import round_score, sort_rankings


def build_jd_vector(
    jd_skills: List[str],
    vocabulary: List[str]
) -> List[int]:

    normalized_skills = []

    for skill in jd_skills:
        canonical = normalize_skill(skill.lower())

        if canonical:
            normalized_skills.append(canonical)

    normalized_skill_set = set(normalized_skills)

    vector = []

    for vocab_skill in vocabulary:
        if vocab_skill in normalized_skill_set:
            vector.append(1)
        else:
            vector.append(0)

    return vector


def compute_rankings(
    jobs: List[Dict],
    vocabulary: List[str],
    tfidf_vectors: Dict[str, List[float]]
) -> Dict:

    final_rankings = {}

    for job in jobs:
        all_skills = (
            job["required_skills"] +
            job["preferred_skills"]
        )

        jd_vector = build_jd_vector(
            all_skills,
            vocabulary
        )

        rankings = []

        for candidate_name, resume_vector in tfidf_vectors.items():

            similarity = cosine_similarity(
                resume_vector,
                jd_vector
            )

            rankings.append({
                "candidate": candidate_name,
                "score": similarity
            })

        sorted_rankings = sort_rankings(rankings)

        top_3 = []

        for item in sorted_rankings[:3]:
            top_3.append({
                "candidate": item["candidate"],
                "score": round_score(item["score"])
            })

        final_rankings[job["id"]] = top_3

    return final_rankings


def inspect_rankings(rankings: Dict) -> Dict:
    return rankings