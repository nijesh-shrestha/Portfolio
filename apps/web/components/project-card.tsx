"use client";

import { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

// Github not available in this lucide-react version
function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

type TechStack = Record<string, string[]>;

interface Project {
  id: string;
  title: string;
  tagline: string;
  tech_stack: TechStack;
  architecture: string;
  highlights: string[];
  links: {
    github: string;
    live_demo: string;
    architecture_diagram?: string;
  };
}

export function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  const reducedMotion = useReducedMotion();

  // Flatten all tech tags
  const allTags = Object.values(project.tech_stack).flat();

  return (
    <motion.article
      className="rounded-3xl bg-card border border-border overflow-hidden shadow-[0_4px_12px_rgba(46,39,35,0.05)] hover:shadow-[0_8px_20px_rgba(46,39,35,0.1)] transition-all duration-300 ease-out hover:border-primary/20"
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      whileHover={reducedMotion ? undefined : { y: -5 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Card header — always visible */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-semibold text-foreground leading-snug">
              {project.title}
            </h2>
            <p className="text-sm text-foreground/70 mt-1 leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* External links */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub: ${project.title}`}
              className="p-2 rounded-xl text-foreground/60 hover:text-primary hover:bg-primary/10 transition-colors"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={project.links.live_demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo: ${project.title}`}
              className="p-2 rounded-xl text-foreground/60 hover:text-primary hover:bg-primary/10 transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        {/* Tech stack badges */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {allTags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-0.5 rounded-full border border-border text-foreground/60 font-mono"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Architecture string */}
        <p className="mt-4 text-xs font-mono text-primary/70 truncate">
          {project.architecture}
        </p>
      </div>

      {/* Expand toggle */}
      <button
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="w-full flex items-center justify-between px-6 py-3 border-t border-border text-xs text-foreground/60 hover:text-foreground hover:bg-card/50 transition-colors"
      >
        <span>{expanded ? "Hide highlights" : "Show highlights"}</span>
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Expandable highlights drawer */}
      {expanded && (
        <div className="px-6 pb-6 border-t border-border bg-card/50">
          <ul className="mt-4 space-y-2">
            {project.highlights.map((highlight, i) => (
              <li
                key={i}
                className="flex gap-3 text-sm text-foreground/70 leading-relaxed"
              >
                <span className="text-primary shrink-0 mt-0.5">•</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.article>
  );
}
