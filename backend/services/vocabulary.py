from typing import Dict, List

from services.normalizer import normalize_skills


def build_vocabulary(resumes: List[Dict]) -> List[str]:
    vocabulary_set = set()

    for resume in resumes:
        normalized = normalize_skills(resume["skills"])

        for skill in normalized:
            vocabulary_set.add(skill)

    vocabulary = sorted(vocabulary_set)

    print(f"[VOCABULARY SIZE]: {len(vocabulary)}")

    return vocabulary