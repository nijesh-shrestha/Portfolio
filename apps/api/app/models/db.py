from typing import Optional
from sqlmodel import SQLModel, Field
from pgvector.sqlalchemy import Vector
from sqlalchemy import Column


class DocumentChunk(SQLModel, table=True):
    """Stores chunked text with embeddings for RAG retrieval."""

    __tablename__ = "document_chunks"

    id: Optional[int] = Field(default=None, primary_key=True)
    source: str = Field(index=True)           # e.g. "project:ai-devops-copilot" or "bio"
    content: str
    embedding: Optional[list[float]] = Field(
        default=None,
        sa_column=Column(Vector(1536)),        # OpenAI text-embedding-3-small dimension
    )


class Project(SQLModel, table=True):
    """Stores portfolio project data."""

    __tablename__ = "projects"

    id: Optional[int] = Field(default=None, primary_key=True)
    slug: str = Field(unique=True, index=True)
    title: str
    tagline: str
    tech_stack_json: str          # JSON-encoded dict
    architecture: str
    highlights_json: str          # JSON-encoded list
    github_url: str = ""
    live_demo_url: str = ""
    architecture_diagram_url: str = ""
