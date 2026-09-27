"use client";

import { useState, useRef, useCallback } from "react";
import { Send, Loader2 } from "lucide-react";

interface SourceChunk {
  content: string;
  source: string;
  score: number;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  sources?: SourceChunk[];
  streaming?: boolean;
}

const API_URL =
  typeof window !== "undefined"
    ? (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000")
    : "http://localhost:8000";

export function Playground() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [sources, setSources] = useState<SourceChunk[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const query = prompt.trim();
      if (!query || isStreaming) return;

      // Add user message
      setMessages((prev) => [...prev, { role: "user", content: query }]);
      setPrompt("");
      setSources([]);
      setIsStreaming(true);

      // Placeholder assistant message for streaming
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "", streaming: true },
      ]);

      abortRef.current = new AbortController();

      try {
        const res = await fetch(`${API_URL}/api/v1/query`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query }),
          signal: abortRef.current.signal,
        });

        if (!res.ok || !res.body) throw new Error("Stream failed");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });

          // Parse SSE lines
          for (const line of chunk.split("\n")) {
            if (line.startsWith("data: ")) {
              const raw = line.slice(6).trim();
              if (raw === "[DONE]") continue;
              try {
                const parsed = JSON.parse(raw);
                if (parsed.token) {
                  accumulated += parsed.token;
                  setMessages((prev) =>
                    prev.map((m, i) =>
                      i === prev.length - 1
                        ? { ...m, content: accumulated }
                        : m
                    )
                  );
                }
                if (parsed.sources) {
                  setSources(parsed.sources);
                }
              } catch {
                // non-JSON SSE line, skip
              }
            }
          }
        }

        // Mark streaming done
        setMessages((prev) =>
          prev.map((m, i) =>
            i === prev.length - 1 ? { ...m, streaming: false } : m
          )
        );
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") return;
        setMessages((prev) =>
          prev.map((m, i) =>
            i === prev.length - 1
              ? {
                  ...m,
                  content: "Something went wrong. Is the API running?",
                  streaming: false,
                }
              : m
          )
        );
      } finally {
        setIsStreaming(false);
      }
    },
    [prompt, isStreaming]
  );

  return (
    <div className="flex flex-col h-[600px] max-w-7xl w-full mx-auto px-6 py-6">
      <div className="flex flex-1 overflow-hidden gap-6">
        {/* Left panel — chat */}
        <section className="flex flex-col flex-1 min-w-0 rounded-3xl border border-border bg-card overflow-hidden shadow-[0_4px_12px_rgba(46,39,35,0.05)]">
          {/* Header */}
          <div className="px-5 py-4 border-b border-border">
            <h1 className="text-sm font-semibold text-foreground">
              AI Playground
            </h1>
            <p className="text-xs text-foreground/60 mt-0.5">
              Ask me about my projects, skills, or experience
            </p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
                <p className="text-foreground/70 text-sm">
                  Ask a question to get started.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {[
                    "What projects have you built?",
                    "Do you know Kubernetes?",
                    "Tell me about your RAG experience",
                  ].map((s) => (
                    <button
                      key={s}
                      onClick={() => setPrompt(s)}
                      className="text-xs px-3 py-1.5 rounded-full border border-border text-foreground/70 hover:border-primary/40 hover:text-primary transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground border border-border"
                  } ${msg.streaming && !msg.content ? "stream-cursor" : ""}`}
                >
                  {msg.content || (msg.streaming ? "" : "—")}
                  {msg.streaming && msg.content && (
                    <span
                      className="inline-block w-0.5 h-3.5 bg-primary ml-0.5 animate-pulse align-middle"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-4 border-t border-border"
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask anything..."
                disabled={isStreaming}
                className="flex-1 bg-background border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary/40 disabled:opacity-50 transition-colors"
              />
              <button
                type="submit"
                disabled={!prompt.trim() || isStreaming}
                aria-label="Send message"
                className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                {isStreaming ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Send size={15} />
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Right panel — source chunks */}
        <aside className="w-80 shrink-0 rounded-3xl border border-border bg-card overflow-hidden flex flex-col shadow-[0_4px_12px_rgba(46,39,35,0.05)]">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="text-sm font-semibold text-foreground">
              Retrieved Context
            </h2>
            <p className="text-xs text-foreground/60 mt-0.5">
              Source chunks used to generate the answer
            </p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {sources.length === 0 ? (
              <p className="text-xs text-foreground/40 text-center mt-6">
                Source chunks will appear here after a query.
              </p>
            ) : (
              sources.map((chunk, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-background p-3"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono text-primary/80 truncate max-w-[70%]">
                      {chunk.source}
                    </span>
                    <span className="text-[10px] text-foreground/40">
                      {(chunk.score * 100).toFixed(0)}%
                    </span>
                  </div>
                  <p className="text-xs text-foreground/70 leading-relaxed line-clamp-4">
                    {chunk.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
