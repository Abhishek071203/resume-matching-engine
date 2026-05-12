import re
from typing import List

from data.aliases import SKILL_ALIASES


MULTI_WORD_ALIASES = sorted(
    [key for key in SKILL_ALIASES if " " in key or "-" in key or "/" in key],
    key=len,
    reverse=True
)


def normalize_skill(skill: str) -> str:
    cleaned = skill.strip().lower()

    for alias in MULTI_WORD_ALIASES:
        if cleaned == alias:
            return SKILL_ALIASES[alias]

    if cleaned in SKILL_ALIASES:
        return SKILL_ALIASES[cleaned]

    return ""


def normalize_skills(raw_skills: str) -> List[str]:
    split_skills = raw_skills.lower().split(",")

    normalized = []
    seen = set()

    for skill in split_skills:
        cleaned = skill.strip()

        canonical = normalize_skill(cleaned)

        if canonical and canonical not in seen:
            normalized.append(canonical)
            seen.add(canonical)

    return normalized


def inspect_normalization(raw_skills: str) -> dict:
    return {
        "input": raw_skills,
        "normalized": normalize_skills(raw_skills)
    }
    