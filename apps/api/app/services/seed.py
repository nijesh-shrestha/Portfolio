"""
Seed script — populates projects and document_chunks tables from
systemDataSeed.json and a dummy bio. Run once on startup via lifespan.
"""
import json
import asyncio
from pathlib import Path
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import AsyncSessionLocal
from app.services.rag import embed

SEED_FILE = Path(__file__).parent.parent.parent.parent.parent / "systemDataSeed.json"

DUMMY_BIO = """
Nijesh Shrestha is a Full-Stack AI & DevOps Engineer with 3+ years of experience
building production-grade systems. He specialises in designing scalable RAG pipelines,
autonomous AI agent loops, and cloud-native infrastructure on Azure and Kubernetes.

He has deep expertise in Python (FastAPI, LangChain, LangGraph), TypeScript (Next.js),
and the full DevOps toolchain — Docker, Kubernetes, Helm, Terraform, and GitHub Actions.

Nijesh is passionate about bridging the gap between AI research and production deployment,
and has shipped multi-tenant SaaS platforms, real-time observability stacks, and
AI-powered developer tooling used in enterprise environments.

He is currently open to senior full-stack or AI/ML engineering roles,
consulting engagements, and open-source collaborations.
""".strip()


async def chunk_text(text: str, chunk_size: int = 300, overlap: int = 50) -> list[str]:
    """Split text into overlapping chunks."""
    words = text.split()
    chunks = []
    i = 0
    while i < len(words):
        chunk = " ".join(words[i : i + chunk_size])
        chunks.append(chunk)
        i += chunk_size - overlap
    return chunks


async def seed_database() -> None:
    """Seed projects and document_chunks if tables are empty."""
    async with AsyncSessionLocal() as db:
        # Check if already seeded
        result = await db.execute(text("SELECT COUNT(*) FROM document_chunks"))
        count = result.scalar()
        if count and count > 0:
            print("Database already seeded, skipping.")
            return

        print("Seeding database...")

        # Load seed JSON
        with open(SEED_FILE) as f:
            seed_data = json.load(f)

        # ── Seed projects ──────────────────────────────────────────────
        for project in seed_data["featured_projects"]:
            await db.execute(
                text(
                    """
                    INSERT INTO projects
                        (slug, title, tagline, tech_stack_json, architecture,
                         highlights_json, github_url, live_demo_url, architecture_diagram_url)
                    VALUES
                        (:slug, :title, :tagline, :tech_stack_json, :architecture,
                         :highlights_json, :github_url, :live_demo_url, :arch_diagram_url)
                    ON CONFLICT (slug) DO NOTHING
                    """
                ),
                {
                    "slug": project["id"],
                    "title": project["title"],
                    "tagline": project["tagline"],
                    "tech_stack_json": json.dumps(project["tech_stack"]),
                    "architecture": project["architecture"],
                    "highlights_json": json.dumps(project["highlights"]),
                    "github_url": project["links"].get("github", ""),
                    "live_demo_url": project["links"].get("live_demo", ""),
                    "arch_diagram_url": project["links"].get("architecture_diagram", ""),
                },
            )

        # ── Seed document chunks for RAG ───────────────────────────────
        chunks_to_embed: list[tuple[str, str]] = []  # (source, content)

        # Project chunks
        for project in seed_data["featured_projects"]:
            project_text = (
                f"Project: {project['title']}\n"
                f"Description: {project['tagline']}\n"
                f"Architecture: {project['architecture']}\n"
                f"Highlights: " + " ".join(project["highlights"])
            )
            text_chunks = await chunk_text(project_text)
            for chunk in text_chunks:
                chunks_to_embed.append((f"project:{project['id']}", chunk))

        # Bio chunks
        bio_chunks = await chunk_text(DUMMY_BIO)
        for chunk in bio_chunks:
            chunks_to_embed.append(("bio", chunk))

        # Embed and insert
        for source, content in chunks_to_embed:
            try:
                vector = await embed(content)
                vector_str = "[" + ",".join(str(x) for x in vector) + "]"
                await db.execute(
                    text(
                        """
                        INSERT INTO document_chunks (source, content, embedding)
                        VALUES (:source, :content, :embedding ::vector)
                        """
                    ),
                    {"source": source, "content": content, "embedding": vector_str},
                )
            except Exception as e:
                print(f"Warning: failed to embed chunk from {source}: {e}")

        await db.commit()
        print(f"Seeded {len(chunks_to_embed)} document chunks and {len(seed_data['featured_projects'])} projects.")
