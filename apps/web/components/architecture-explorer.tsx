"use client";

import { useMemo, useState } from "react";

const nodeColors = {
  browser: "#c5f36a",
  gateway: "#8bc5ff",
  agent: "#d1b3ff",
  redis: "#ffcb69",
  database: "#9ad9ff",
  ai: "#ff9fc2",
  infra: "#7ce6d2",
} as const;

const nodeMeta: Record<
  string,
  { responsibility: string; inputs: string; outputs: string; dependencies: string; failureModes: string; security: string }
> = {
  browser: {
    responsibility: "User-facing interface for review requests and results display.",
    inputs: "Pull request details, repository context, and user actions.",
    outputs: "Requests to the gateway and rendered result states.",
    dependencies: "Gateway API and browser state.",
    failureModes: "Timeouts or invalid input handled in the client and network layer.",
    security: "Frontend validation, clear error states, and safe navigation patterns.",
  },
  gateway: {
    responsibility: "Receives requests, validates payloads, and routes work to workers or the AI agent layer.",
    inputs: "Review requests, API payloads, and job metadata.",
    outputs: "Queued tasks and result responses.",
    dependencies: "Agent service, Redis coordination, and request validation.",
    failureModes: "Malformed payloads, timeout, or upstream dependency issue.",
    security: "Authentication, validation, and rate limiting are important operational controls.",
  },
  agent: {
    responsibility: "Applies the workflow logic for analysis, check generation, or review synthesis.",
    inputs: "Context, policy checks, retrieval results, and provider responses.",
    outputs: "Recommendations, summaries, and structured review output.",
    dependencies: "Gateway routing, Redis queue events, database and AI providers.",
    failureModes: "AI timeout, retrieval gaps, or incomplete workflow execution.",
    security: "Prompt handling, validation, and explicit fallback behavior remain necessary.",
  },
  redis: {
    responsibility: "Coordinates queueing or short-lived state handoff between services.",
    inputs: "Task state, event notifications, and coordination metadata.",
    outputs: "Queue state, worker notifications, and short-lived context.",
    dependencies: "Gateway and workers.",
    failureModes: "Queue outage or transient coordination failure.",
    security: "Operational isolation and retention policy need explicit validation.",
  },
  database: {
    responsibility: "Stores persistent application state, metadata, and retrieval data.",
    inputs: "Project metadata, vectors, and persisted review state.",
    outputs: "Context retrieval and durable records.",
    dependencies: "AI retrieval and worker services.",
    failureModes: "Connection saturation, failed writes, or stale retrieval inputs.",
    security: "Transactions, access control, and backup policy must be verified in production.",
  },
  ai: {
    responsibility: "Generates embeddings or final output using an external model provider.",
    inputs: "Prompt context, retrieval data, and model requests.",
    outputs: "Model responses, summaries, and extracted recommendations.",
    dependencies: "Gateway and agent service.",
    failureModes: "Quota exhaustion, provider outage, or timeout.",
    security: "Token management, prompt constraints, and graceful fallback need explicit handling.",
  },
  infra: {
    responsibility: "Runs and deploys the application stack in a stable runtime environment.",
    inputs: "Images, manifests, configs, and deployment automation.",
    outputs: "Healthy deployment and operational signals.",
    dependencies: "Containerization, manifests, and delivery automation.",
    failureModes: "Failed rollout, service drift, or unhealthy runtime state.",
    security: "Secrets handling, least privilege, and release safety require explicit verification.",
  },
};

type FlowMode = "request" | "failure";
type NodeId = keyof typeof nodeColors;

type DiagramNode = {
  id: NodeId;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

type DiagramEdge = {
  id: string;
  from: NodeId;
  to: NodeId;
  label: string;
  kind: "primary" | "failure";
};

const nodeLayout: Record<NodeId, DiagramNode> = {
  browser: { id: "browser", label: "Browser", x: 30, y: 160, width: 160, height: 70 },
  gateway: { id: "gateway", label: "Gateway / API", x: 250, y: 150, width: 180, height: 80 },
  agent: { id: "agent", label: "Agent / worker", x: 500, y: 150, width: 180, height: 80 },
  redis: { id: "redis", label: "Redis", x: 500, y: 290, width: 180, height: 70 },
  database: { id: "database", label: "PostgreSQL / pgvector", x: 770, y: 150, width: 190, height: 80 },
  ai: { id: "ai", label: "AI provider", x: 770, y: 290, width: 170, height: 70 },
  infra: { id: "infra", label: "Deployment / infra", x: 1030, y: 150, width: 180, height: 80 },
};

const baseEdges: DiagramEdge[] = [
  { id: "browser-gateway", from: "browser", to: "gateway", label: "request", kind: "primary" },
  { id: "gateway-agent", from: "gateway", to: "agent", label: "review task", kind: "primary" },
  { id: "agent-database", from: "agent", to: "database", label: "context lookup", kind: "primary" },
  { id: "agent-ai", from: "agent", to: "ai", label: "model request", kind: "primary" },
  { id: "agent-gateway", from: "agent", to: "gateway", label: "results", kind: "primary" },
  { id: "gateway-browser", from: "gateway", to: "browser", label: "response", kind: "primary" },
  { id: "gateway-redis", from: "gateway", to: "redis", label: "queue / state", kind: "primary" },
  { id: "agent-redis", from: "agent", to: "redis", label: "event flow", kind: "primary" },
  { id: "infra-gateway", from: "infra", to: "gateway", label: "deployment", kind: "primary" },
];

const failureEdges: DiagramEdge[] = [
  { id: "ai-failure", from: "ai", to: "agent", label: "timeout / quota", kind: "failure" },
  { id: "database-failure", from: "database", to: "agent", label: "connection issue", kind: "failure" },
];

function edgePath(from: DiagramNode, to: DiagramNode) {
  const startX = from.x + from.width;
  const startY = from.y + from.height / 2;
  const endX = to.x;
  const endY = to.y + to.height / 2;
  const controlX = (startX + endX) / 2;
  return `M ${startX} ${startY} C ${controlX} ${startY}, ${controlX} ${endY}, ${endX} ${endY}`;
}

export function ArchitectureExplorer() {
  const [selectedNode, setSelectedNode] = useState<NodeId>("gateway");
  const [mode, setMode] = useState<FlowMode>("request");

  const nodes = useMemo(() => Object.values(nodeLayout), []);
  const edges = useMemo(() => (mode === "request" ? baseEdges : [...baseEdges, ...failureEdges]), [mode]);
  const meta = nodeMeta[selectedNode] ?? nodeMeta.gateway;

  return (
    <div className="architecture-explorer">
      <div className="architecture-toolbar">
        <div className="segment-control" aria-label="Architecture mode controls">
          <button type="button" className={mode === "request" ? "is-active" : ""} onClick={() => setMode("request")}>
            Show request flow
          </button>
          <button type="button" className={mode === "failure" ? "is-active" : ""} onClick={() => setMode("failure")}>
            Show failure scenario
          </button>
        </div>
        <button type="button" className="clear-button" onClick={() => setSelectedNode("gateway")}>
          Reset selection
        </button>
      </div>

      <div className="architecture-layout">
        <div className="diagram-panel">
          <svg viewBox="0 0 1240 440" className="architecture-svg" role="img" aria-labelledby="architecture-title architecture-desc">
            <title id="architecture-title">Architecture explorer</title>
            <desc id="architecture-desc">
              Browser requests reach the gateway, which coordinates the AI agent, queue, database, and deployment stack.
            </desc>
            {edges.map((edge) => {
              const fromNode = nodeLayout[edge.from];
              const toNode = nodeLayout[edge.to];
              const path = edgePath(fromNode, toNode);
              const failureClass = edge.kind === "failure" ? "edge edge-failure" : "edge";
              return (
                <g key={edge.id}>
                  <path d={path} className={failureClass} markerEnd={edge.kind === "primary" ? "url(#arrowhead)" : undefined} />
                  <text x={(fromNode.x + toNode.x + fromNode.width) / 2} y={(fromNode.y + toNode.y + fromNode.height) / 2 - 10} className="edge-label">
                    {edge.label}
                  </text>
                </g>
              );
            })}

            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#c5f36a" />
              </marker>
            </defs>

            {nodes.map((node) => {
              const isSelected = selectedNode === node.id;
              return (
                <g
                  key={node.id}
                  tabIndex={0}
                  role="button"
                  onClick={() => setSelectedNode(node.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedNode(node.id);
                    }
                  }}
                  className={`diagram-node-group ${isSelected ? "is-selected" : ""}`}
                  transform={`translate(${node.x}, ${node.y})`}
                  aria-label={`${node.label} node`}
                >
                  <rect width={node.width} height={node.height} rx={14} className={`diagram-node diagram-node-${node.id}`} />
                  <text x={node.width / 2} y={node.height / 2 + 6} textAnchor="middle" className="diagram-node-label">
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <aside className="node-detail-panel">
          <p className="detail-label">Selected node</p>
          <h3>{selectedNode}</h3>
          <ul>
            <li>
              <span>Responsibility</span>
              <p>{meta.responsibility}</p>
            </li>
            <li>
              <span>Inputs</span>
              <p>{meta.inputs}</p>
            </li>
            <li>
              <span>Outputs</span>
              <p>{meta.outputs}</p>
            </li>
            <li>
              <span>Dependencies</span>
              <p>{meta.dependencies}</p>
            </li>
            <li>
              <span>Failure modes</span>
              <p>{meta.failureModes}</p>
            </li>
            <li>
              <span>Security / reliability</span>
              <p>{meta.security}</p>
            </li>
          </ul>
        </aside>
      </div>

      <div className="architecture-legend" aria-label="Architecture legend">
        {Object.entries(nodeColors).map(([id, color]) => (
          <span key={id}>
            <i className="legend-swatch" style={{ background: color }} />
            {nodeLayout[id as NodeId]?.label}
          </span>
        ))}
      </div>
    </div>
  );
}
