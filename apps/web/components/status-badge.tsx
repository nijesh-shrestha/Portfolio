"use client";

import { useEffect, useState } from "react";

type Status = "online" | "offline" | "loading";

export function StatusBadge() {
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"}/health`,
          { signal: AbortSignal.timeout(3000) }
        );
        setStatus(res.ok ? "online" : "offline");
      } catch {
        setStatus("offline");
      }
    };

    check();
    // Re-check every 30 seconds
    const interval = setInterval(check, 30_000);
    return () => clearInterval(interval);
  }, []);

  const label =
    status === "loading"
      ? "Checking..."
      : status === "online"
      ? "All Systems Operational"
      : "API Offline";

  const dotColor =
    status === "loading"
      ? "bg-yellow-400"
      : status === "online"
      ? "bg-emerald-400"
      : "bg-red-400";

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/8 bg-white/3 text-xs text-[#888]">
      <span
        className={`w-1.5 h-1.5 rounded-full ${dotColor} ${
          status === "online" ? "animate-pulse" : ""
        }`}
        aria-hidden="true"
      />
      {label}
    </div>
  );
}
