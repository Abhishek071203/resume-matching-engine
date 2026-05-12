from typing import Dict, List
from pydantic import BaseModel


class CandidateMatch(BaseModel):
    candidate: str
    score: float


class MatchResponse(BaseModel):
    matches: Dict[str, List[CandidateMatch]]