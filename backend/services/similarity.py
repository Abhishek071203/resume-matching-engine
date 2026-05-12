import math
from typing import List


def dot_product(a: List[float], b: List[float]) -> float:
    return sum(x * y for x, y in zip(a, b))


def vector_norm(vector: List[float]) -> float:
    return math.sqrt(sum(value * value for value in vector))


def cosine_similarity(
    vector_a: List[float],
    vector_b: List[float]
) -> float:

    numerator = dot_product(vector_a, vector_b)

    norm_a = vector_norm(vector_a)
    norm_b = vector_norm(vector_b)

    if norm_a == 0 or norm_b == 0:
        return 0.0

    similarity = numerator / (norm_a * norm_b)

    return similarity


def inspect_similarity(
    vector_a: List[float],
    vector_b: List[float]
) -> dict:

    return {
        "similarity": cosine_similarity(vector_a, vector_b)
    }