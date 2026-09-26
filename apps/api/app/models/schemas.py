from pydantic import BaseModel
from typing import Any


class QueryRequest(BaseModel):
    query: str


class SourceChunk(BaseModel):
    content: str
    source: str
    score: float


class ProjectResponse(BaseModel):
    id: str
    title: str
    tagline: str
    tech_stack: dict[str, list[str]]
    architecture: str
    highlights: list[str]
    links: dict[str, str]


class HealthResponse(BaseModel):
    status: str
    database: str
    version: str = "1.0.0"
