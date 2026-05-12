from typing import Dict, List


def round_score(score: float) -> float:
    return round(score, 2)


def sort_rankings(rankings: List[Dict]) -> List[Dict]:
    return sorted(
        rankings,
        key=lambda item: (-item["score"], item["candidate"])
    )
    