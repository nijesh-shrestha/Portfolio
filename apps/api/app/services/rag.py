import json
from typing import AsyncGenerator
from openai import AsyncOpenAI
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.config import settings
from app.models.schemas import SourceChunk

client = AsyncOpenAI(api_key=settings.openai_api_key)

EMBEDDING_MODEL = "text-embedding-3-small"
CHAT_MODEL = "gpt-4o-mini"
TOP_K = 4


async def embed(text: str) -> list[float]:
    """Generate an embedding vector for the given text."""
    response = await client.embeddings.create(
        model=EMBEDDING_MODEL,
        input=text,
    )
    return response.data[0].embedding


async def retrieve_chunks(
    db: AsyncSession, query_embedding: list[float], top_k: int = TOP_K
) -> list[SourceChunk]:
    """Retrieve the most relevant document chunks using cosine similarity."""
    embedding_str = "[" + ",".join(str(x) for x in query_embedding) + "]"
    result = await db.execute(
        text(
            """
            SELECT content, source,
                   1 - (embedding <=> :embedding ::vector) AS score
            FROM document_chunks
            ORDER BY embedding <=> :embedding ::vector
            LIMIT :top_k
            """
        ),
        {"embedding": embedding_str, "top_k": top_k},
    )
    rows = result.fetchall()
    return [
        SourceChunk(content=row.content, source=row.source, score=float(row.score))
        for row in rows
    ]


async def stream_rag_response(
    query: str, chunks: list[SourceChunk]
) -> AsyncGenerator[str, None]:
    """Stream a RAG response token-by-token as SSE."""
    context = "\n\n---\n\n".join(
        f"[{chunk.source}]\n{chunk.content}" for chunk in chunks
    )
    messages = [
        {
            "role": "system",
            "content": (
                "You are an AI assistant for a developer portfolio. "
                "Answer questions about the developer's skills, projects, and experience "
                "using only the provided context. Be concise and direct.\n\n"
                f"Context:\n{context}"
            ),
        },
        {"role": "user", "content": query},
    ]

    # Stream sources first as a single SSE event
    sources_payload = json.dumps(
        {"sources": [s.model_dump() for s in chunks]}
    )
    yield f"data: {sources_payload}\n\n"

    # Stream tokens
    async with client.beta.chat.completions.stream(
        model=CHAT_MODEL,
        messages=messages,  # type: ignore[arg-type]
        max_tokens=512,
    ) as stream:
        async for event in stream:
            delta = event.choices[0].delta if event.choices else None
            if delta and delta.content:
                token_payload = json.dumps({"token": delta.content})
                yield f"data: {token_payload}\n\n"

    yield "data: [DONE]\n\n"
