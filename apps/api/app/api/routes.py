import json
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.models.schemas import QueryRequest, ProjectResponse
from app.services.rag import embed, retrieve_chunks, stream_rag_response

router = APIRouter(prefix="/api/v1")


@router.get("/projects", response_model=list[ProjectResponse])
async def list_projects(db: AsyncSession = Depends(get_db)):
    """Return all portfolio projects."""
    result = await db.execute(
        text("SELECT * FROM projects ORDER BY id")
    )
    rows = result.fetchall()
    projects = []
    for row in rows:
        projects.append(
            ProjectResponse(
                id=row.slug,
                title=row.title,
                tagline=row.tagline,
                tech_stack=json.loads(row.tech_stack_json),
                architecture=row.architecture,
                highlights=json.loads(row.highlights_json),
                links={
                    "github": row.github_url,
                    "live_demo": row.live_demo_url,
                    "architecture_diagram": row.architecture_diagram_url,
                },
            )
        )
    return projects


@router.post("/query")
async def query_rag(
    request: QueryRequest,
    db: AsyncSession = Depends(get_db),
):
    """RAG endpoint — streams token-by-token SSE response."""
    if not request.query.strip():
        raise HTTPException(status_code=400, detail="Query cannot be empty")

    query_embedding = await embed(request.query)
    chunks = await retrieve_chunks(db, query_embedding)

    return StreamingResponse(
        stream_rag_response(request.query, chunks),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
        },
    )
