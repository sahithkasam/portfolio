import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { ExternalLink, Github } from "lucide-react";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p) return {};

  const title = `${p.title} — Case Study`;

  return {
    title,
    description: p.summary,
    openGraph: {
      title,
      description: p.summary,
      type: "article",
    },
  } satisfies Metadata;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p) notFound();

  return (
    <main className="min-h-screen pt-28 pb-16">
      <Container>
        <div className="mb-8">
          <Link
            href="/projects"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            ← Back to Projects
          </Link>
        </div>

        <header className="rounded-3xl glass neo p-7 sm:p-10">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            Case Study
          </p>
          <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-5xl">
            {p.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground">
            {p.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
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
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <section className="rounded-3xl glass neo p-6 lg:col-span-2">
            <h2 className="font-heading text-xl font-semibold">Problem</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {p.problem}
            </p>

            <h2 className="mt-8 font-heading text-xl font-semibold">Approach</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>• Defined a fast user flow (scan → understand → act).</li>
              <li>• Built reusable UI primitives for consistent interactions.</li>
              <li>• Optimized bundle by deferring non-critical UI and using stable state.
              </li>
            </ul>

            <h2 className="mt-8 font-heading text-xl font-semibold">Outcome</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>• Clean recruiter-friendly storytelling.</li>
              <li>• Measurable performance mindset baked in.</li>
              <li>• Scalable structure for more case studies.</li>
            </ul>
          </section>

          <aside className="rounded-3xl glass neo p-6">
            <h3 className="font-heading text-base font-semibold">Highlights</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {(p.highlights?.length ? p.highlights : [
                "Polished UI and hierarchy",
                "Strong component architecture",
                "Fast interactions",
              ]).map((h) => (
                <li key={h}>• {h}</li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl bg-white/5 p-4">
              <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                Recruiter notes
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                This section is intentionally structured: problem → approach → outcome.
                MAANG teams look for clarity and trade-offs.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </main>
  );
}
