from fastapi import APIRouter, Response
from prometheus_client import (
    Counter,
    Histogram,
    generate_latest,
    CONTENT_TYPE_LATEST,
)

router = APIRouter()

# ── Prometheus metrics ─────────────────────────────────────────────────────────
request_counter = Counter(
    "portfolio_api_requests_total",
    "Total HTTP requests",
    ["method", "endpoint", "status_code"],
)

rag_latency = Histogram(
    "portfolio_rag_latency_seconds",
    "RAG query end-to-end latency",
    buckets=[0.1, 0.25, 0.5, 1.0, 2.5, 5.0, 10.0],
)

rag_request_counter = Counter(
    "portfolio_rag_requests_total",
    "Total RAG queries processed",
)


@router.get("/metrics")
async def metrics():
    """Prometheus metrics endpoint."""
    return Response(
        content=generate_latest(),
        media_type=CONTENT_TYPE_LATEST,
    )
