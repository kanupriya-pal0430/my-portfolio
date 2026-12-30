"use client";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

type Project = {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  accent: string;
  stat: string;
  /** GitHub repository. No button is shown without it. */
  github?: string;
  /** Deployed app. No button is shown without it. */
  live?: string;
  /** Keeps the project in this file but off the page. */
  hidden?: boolean;
};

const GITHUB = "https://github.com/kanupriya-pal0430";

// Personal projects. When one is deployed, add: live: "https://..."
const aiProjects: Project[] = [
  {
    title: "Chat with Docs",
    subtitle: "RAG · Cited Answers",
    description:
      "Multi-document Q&A with streaming answers. Every citation opens the source with the supporting sentence highlighted. Hybrid search merges pgvector and Postgres full-text results with Reciprocal Rank Fusion, and an eval suite compares search strategies and tests refusals.",
    tech: ["Next.js", "TypeScript", "pgvector", "PostgreSQL", "AI SDK", "Evals"],
    accent: "#E8572A",
    stat: "Hybrid search",
    github: `${GITHUB}/rag-document-chat`,
  },
  {
    title: "Generative UI Chat",
    subtitle: "Shop Assistant · Approved Actions",
    description:
      "A shop assistant that answers with React components. It places a demo order only after the user approves, and approvals are signed on the server so a changed browser cannot fake one. Prices come only from server data, and one crashing card never breaks the chat.",
    tech: ["Next.js", "TypeScript", "AI SDK", "Generative UI", "Zod"],
    accent: "#C9A84C",
    stat: "Signed approvals",
    github: `${GITHUB}/generative-ui-chat`,
  },
  {
    title: "AI Task Agent",
    subtitle: "Tool Calling · Human in the Loop",
    description:
      "A multi-step agent for a task board. It shows its plan before a big job, follows a permission policy enforced in code, always asks before deletes and can undo the last request. Includes token and latency tracing, scenario-based evals and an MCP server.",
    tech: ["Next.js", "TypeScript", "AI SDK", "MCP", "Agent Evals", "Zod"],
    accent: "#00B894",
    stat: "Approval + undo",
    github: `${GITHUB}/ai-task-agent`,
  },
  {
    title: "Streaming Chat",
    subtitle: "Resumable LLM Streaming",
    description:
      "Answers survive a lost connection and a page reload. The SSE parser, resumable stream and React hook are written by hand, using event IDs and exponential backoff with jitter. Edits and regenerations are kept as branches.",
    tech: ["Next.js", "TypeScript", "SSE", "React Hooks", "Vitest"],
    accent: "#8B7CF6",
    stat: "No AI SDK",
    github: `${GITHUB}/ai-streaming-chat`,
  },
  {
    title: "AI Product Search",
    subtitle: "Conversational Shopping Search",
    description:
      "Turns messages like “only red” into product filters with structured outputs. Invalid output gets one repair attempt, then falls back to keyword rules. Results are cached, and evals compare prompt versions.",
    tech: ["Next.js", "TypeScript", "AI SDK", "Structured Outputs", "Zod"],
    accent: "#3BA3F2",
    stat: "Repair + fallback",
    github: `${GITHUB}/ai-semantic-search`,
  },
];

const workProjects: Project[] = [
  {
    title: "Reach plc Storefront",
    subtitle: "🇬🇧 UK · Multi-Brand News & Subscription Platform",
    description:
      "Built scalable subscription storefronts on Piano across 12+ UK news brands using reusable global templates, responsive UI patterns and publication-specific configurations.",
    tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Piano", "Responsive Design"],
    accent: "#8B7CF6",
    stat: "12+ publications",
  },
  {
    title: "Teachmint — Education ERP",
    subtitle: "🇮🇳 India · EdTech ERP Platform",
    description:
      "Built and shipped core ERP modules — Student & Teacher Management, Fee Management & Payments, and Attendance & Reports dashboards — inside a microfrontend system with role-based access, used by 1000+ schools across India.",
    tech: ["React.js", "TypeScript", "Next.js", "Microfrontend", "Redux Toolkit"],
    accent: "#4CAF50",
    stat: "1000+ schools",
  },
  {
    title: "Quick-Sale",
    subtitle: "🇬🇧 UK · E-Commerce Platform",
    description:
      "Built a modular e-commerce frontend with 30+ reusable components, multilingual i18n support, WCAG 2.1 AA accessibility and advanced product search, filtering and sorting.",
    tech: ["React.js", "TypeScript", "i18n", "WCAG 2.1", "REST API"],
    accent: "#FF6B6B",
    stat: "30+ components",
  },

  // Not on the current resume. Delete `hidden: true` to show one again.
  {
    title: "Only-Jewels",
    subtitle: "🌍 Global · Luxury Jewellery E-Commerce",
    description:
      "Developed a full-stack MERN commerce platform with SSR, code splitting, lazy loading and responsive UI architecture — cutting initial bundle size by 40%+ for faster cross-device performance.",
    tech: ["React.js", "Node.js", "MongoDB", "Webpack", "SSR"],
    accent: "#3BA3F2",
    stat: "40% smaller bundle",
    hidden: true,
  },
  {
    title: "Healthcare Admin Panel",
    subtitle: "🇺🇸 USA · Healthcare Management Platform",
    description:
      "Developed an enterprise healthcare dashboard with secure APIs, role-based permissions and optimized data tables for large operational datasets.",
    tech: ["React.js", "TypeScript", "GraphQL", "Material UI"],
    accent: "#E17055",
    stat: "Enterprise scale",
    hidden: true,
  },
  {
    title: "Microfrontend Platform",
    subtitle: "🌐 Enterprise · Modular Frontend Architecture",
    description:
      "Designed a modular microfrontend architecture enabling independent deployments, shared UI foundations and reduced cross-team release dependencies.",
    tech: ["React.js", "Microfrontends", "Webpack Module Federation", "Shared State"],
    accent: "#00CEC9",
    stat: "4+ teams, independent deploys",
    hidden: true,
  },
  {
    title: "Frontend Performance Suite",
    subtitle: "⚡ Frontend · Core Web Vitals Optimisation",
    description:
      "Improved React performance using code splitting, lazy loading, memoization and bundle analysis to reduce load times and improve Core Web Vitals.",
    tech: ["React.js", "Web Vitals", "Webpack", "Lighthouse"],
    accent: "#00B894",
    stat: "35–40% faster load",
    hidden: true,
  },
];

const groups = [
  { title: "AI Projects", note: "Personal · Code on GitHub", items: aiProjects },
  { title: "Frontend Work", note: "React · Next.js", items: workProjects },
].map((group) => ({ ...group, items: group.items.filter((p) => !p.hidden) }));

function ProjectLink({ href, label, title }: { href: string; label: string; title: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${title} (opens in a new tab)`}
      className="inline-flex items-center gap-2 font-mono text-[12px] text-paper px-4 py-2.5 rounded-full border border-white/20 hover:border-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
    >
      {label}
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

function ProjectCard({ proj, number, index }: { proj: Project; number: number; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: (index % 3) * 0.15, ease: [0.23, 1, 0.32, 1] }}
      className="group relative flex flex-col border border-white/10 rounded-2xl p-8 bg-surface/20 hover:bg-surface/50 hover:border-white/20 transition-colors duration-500 overflow-hidden"
    >
      {/* Hover gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          background: `radial-gradient(600px circle at top left, ${proj.accent}08, transparent 60%)`,
        }}
      />

      <div className="relative flex flex-col flex-1">
        <div className="flex items-start justify-between mb-6">
          <span
            aria-hidden="true"
            className="font-display text-7xl font-light leading-none"
            style={{ color: proj.accent + "20" }}
          >
            {String(number).padStart(2, "0")}
          </span>
          <span
            className="font-mono text-[11px] px-3 py-1 rounded-full border"
            style={{ color: proj.accent, borderColor: proj.accent + "40", background: proj.accent + "10" }}
          >
            {proj.stat}
          </span>
        </div>

        <h4 className="font-display text-3xl font-light text-paper mb-1">{proj.title}</h4>
        <p className="font-mono text-[11px] text-paper/60 tracking-widest uppercase mb-4">{proj.subtitle}</p>

        <div className="w-12 h-px mb-5" style={{ background: proj.accent + "60" }} />

        <p className="font-body text-[14px] text-paper/70 leading-relaxed mb-6">{proj.description}</p>

        <ul className="flex flex-wrap gap-2">
          {proj.tech.map((t) => (
            <li key={t} className="font-mono text-[11px] text-paper/60 bg-white/5 px-2.5 py-1 rounded-md">
              {t}
            </li>
          ))}
        </ul>

        {(proj.github || proj.live) && (
          <div className="flex flex-wrap gap-3 mt-auto pt-7">
            {proj.live && <ProjectLink href={proj.live} label="Live demo" title={proj.title} />}
            {proj.github && <ProjectLink href={proj.github} label="View code" title={proj.title} />}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="projects" className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-accent mb-4 block -mt-34">
            04 — Selected Work
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-light text-paper leading-tight">
            Things I&apos;ve
            <br />
            <span className="text-muted italic">Built</span>
          </h2>
        </motion.div>

        {groups.map((group, g) => {
          const offset = groups.slice(0, g).reduce((n, prev) => n + prev.items.length, 0);
          return (
            <div key={group.title} className="mb-16 last:mb-0">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-6">
                <h3 className="font-display text-3xl font-light text-paper">{group.title}</h3>
                <span className="font-mono text-[11px] tracking-widest uppercase text-paper/60">{group.note}</span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.items.map((p, i) => (
                  <ProjectCard key={p.title} proj={p} index={i} number={offset + i + 1} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}