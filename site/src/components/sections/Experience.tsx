import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Experience"
          title="Impact-first timeline"
          description="Even if you’re a fresher, write experience like a product team does: what changed, how you shipped it, and why it mattered."
        />

        <div className="space-y-5">
          {experience.map((e) => (
            <div key={e.company} className="rounded-3xl glass neo p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <p className="font-heading text-lg font-semibold">
                    {e.role} · {e.company}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {e.start} — {e.end}
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                {e.bullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
