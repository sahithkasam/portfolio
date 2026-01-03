"use client";

import { useMemo, useState } from "react";
import { ExternalLink, Github, Layers } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";
import { projects, type Project } from "@/lib/data";

const filters = ["All", "React", "Fullstack", "AI", "Data"] as const;

type Filter = (typeof filters)[number];
type Category = Exclude<Filter, "All">;

export function Projects() {
  const [active, setActive] = useState<Filter>("All");

  const filtered = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((p) => p.category.includes(active as Category));
  }, [active]);

  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Projects"
          title="Work that shows craft and impact"
          description="Recruiters scan fast. These cards are designed to communicate problem, solution, stack, and polish in seconds."
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-medium transition focus-ring",
                f === active
                  ? "border-white/20 bg-white/10 text-foreground"
                  : "border-white/10 bg-white/5 text-muted-foreground hover:text-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid gap-5 md:grid-cols-2"
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
        >
          {filtered.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const router = useRouter();

  return (
    <motion.article
      layout
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="group relative cursor-pointer overflow-hidden rounded-3xl glass neo p-6 glass-hover"
      onClick={() => router.push(`/?project=${project.slug}#projects`)}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-heading text-lg font-semibold tracking-tight">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {project.summary}
          </p>
        </div>
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5">
          <Layers className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-5">
        <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
          Problem solved
        </p>
        <p className="mt-2 text-sm text-muted-foreground">{project.problem}</p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {project.links.github ? (
            <a
              className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-muted-foreground transition hover:text-foreground focus-ring"
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
          ) : null}
          {project.links.live ? (
            <a
              className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-muted-foreground transition hover:text-foreground focus-ring"
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="h-4 w-4" /> Live
            </a>
          ) : null}
        </div>

        <p className="text-xs text-muted-foreground opacity-0 transition group-hover:opacity-100">
          Hover = quick scan · Click (later) = deep dive
        </p>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-40"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, hsl(var(--grad-start)), transparent 60%)",
        }}
      />
    </motion.article>
  );
}
