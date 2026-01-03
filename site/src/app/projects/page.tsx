import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getAllProjects } from "@/lib/projects";
import { ExternalLink, Github } from "lucide-react";

export const metadata = {
  title: "Projects",
  description: "Case studies and selected work.",
};

export default function ProjectsPage() {
  const items = getAllProjects();

  return (
    <main className="min-h-screen pt-28 pb-16">
      <Container>
        <SectionHeader
          eyebrow="Projects"
          title="Case studies"
          description="Deep dives that show problem, approach, trade-offs, and results."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {items.map((p) => (
            <article key={p.slug} className="rounded-3xl glass neo p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-heading text-lg font-semibold tracking-tight">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      {p.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {p.summary}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <Link
                  href={`/projects/${p.slug}`}
                  className="rounded-full bg-white/5 px-4 py-2 text-xs text-muted-foreground transition hover:text-foreground"
                >
                  Read case study
                </Link>
                {p.links.github ? (
                  <a
                    href={p.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-muted-foreground transition hover:text-foreground"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                ) : null}
                {p.links.live ? (
                  <a
                    href={p.links.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-muted-foreground transition hover:text-foreground"
                  >
                    <ExternalLink className="h-4 w-4" /> Live
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </main>
  );
}
