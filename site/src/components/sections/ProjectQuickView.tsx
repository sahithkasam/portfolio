"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ExternalLink, Github } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { projects } from "@/lib/data";

export function ProjectQuickView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const slug = searchParams.get("project");

  const project = useMemo(
    () => (slug ? projects.find((p) => p.slug === slug) : null),
    [slug],
  );

  const open = Boolean(project) && pathname === "/";

  function close() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("project");
    const next = params.toString();
    router.replace(next ? `/?${next}` : "/");
  }

  if (!project) return null;

  return (
    <Modal open={open} onClose={close} title={project.title}>
      <p className="text-sm leading-7 text-muted-foreground">
        {project.summary}
      </p>

      <p className="mt-5 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
        Stack
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {project.stack.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href={`/projects/${project.slug}`}
          className="rounded-full bg-white/5 px-4 py-2 text-xs text-muted-foreground transition hover:text-foreground"
          onClick={close}
        >
          Read full case study
        </Link>
        {project.links.github ? (
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-muted-foreground transition hover:text-foreground"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
        ) : null}
        {project.links.live ? (
          <a
            href={project.links.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-muted-foreground transition hover:text-foreground"
          >
            <ExternalLink className="h-4 w-4" /> Live
          </a>
        ) : null}
      </div>
    </Modal>
  );
}
