import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Education"
          title="Academic background"
          description="My academic journey and scores — including CGPA."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {education.map((e) => (
            <article key={`${e.school}-${e.period}`} className="rounded-3xl glass neo p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading text-base font-semibold tracking-tight">
                    {e.school}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{e.degree}</p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground">
                  {e.period}
                </span>
              </div>

              <div className="mt-4 rounded-2xl bg-white/5 px-4 py-3">
                <p className="text-xs text-muted-foreground">Score</p>
                <p className="mt-1 font-heading text-lg font-semibold tracking-tight">
                  {e.score}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
