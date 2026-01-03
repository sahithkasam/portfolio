import { Award, BadgeCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { achievements } from "@/lib/data";

export function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Achievements"
          title="Signals that build credibility"
          description="Certifications and wins that reinforce your fundamentals and your taste for quality."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {achievements.map((a) => (
            <div
              key={a.title}
              className="rounded-3xl glass neo p-6 transition hover:-translate-y-0.5 glass-hover"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5">
                  {a.link ? (
                    <BadgeCheck className="h-4 w-4" />
                  ) : (
                    <Award className="h-4 w-4" />
                  )}
                </span>
                <div>
                  <p className="font-heading text-base font-semibold">{a.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {a.issuer} · {a.year}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
