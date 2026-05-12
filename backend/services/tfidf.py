import math
from typing import Dict, List


def compute_document_frequencies(
    normalized_resumes: List[Dict]
) -> Dict[str, int]:

    frequencies = {}

    for resume in normalized_resumes:
        unique_skills = set(resume["normalized_skills"])

        for skill in unique_skills:
            frequencies[skill] = frequencies.get(skill, 0) + 1

    return frequencies


def compute_idf(
    vocabulary: List[str],
    document_frequencies: Dict[str, int],
    total_documents: int
) -> Dict[str, float]:

    idf_scores = {}

    for skill in vocabulary:
        df = document_frequencies.get(skill, 1)
        idf_scores[skill] = math.log(total_documents / df)

    return idf_scores


def compute_tfidf_vectors(
    normalized_resumes: List[Dict],
    vocabulary: List[str]
) -> Dict[str, List[float]]:

    total_documents = len(normalized_resumes)

    document_frequencies = compute_document_frequencies(
        normalized_resumes
    )

    idf_scores = compute_idf(
        vocabulary,
        document_frequencies,
        total_documents
    )

    vectors = {}

    for resume in normalized_resumes:
        skills = resume["normalized_skills"]

        total_skills = len(skills)

        vector = []

        for vocab_skill in vocabulary:
            if vocab_skill in skills:
                tf = 1 / total_skills
                score = tf * idf_scores[vocab_skill]
            else:
                score = 0.0

            vector.append(score)

        vectors[resume["name"]] = vector

    return vectors


def inspect_tfidf(vectors: Dict[str, List[float]]) -> Dict:
    return vectors