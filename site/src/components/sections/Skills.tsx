import { Code2, Database, Sparkles, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skills } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Skills"
          title="Modern stack, production-ready habits"
          description="A focused toolkit for building fast UI, solid APIs, and AI-assisted experiences."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <SkillCard
            icon={<Code2 className="h-4 w-4" />}
            title="Frontend"
            items={skills.frontend}
          />
          <SkillCard
            icon={<Database className="h-4 w-4" />}
            title="Backend"
            items={skills.backend}
          />
          <SkillCard
            icon={<Wrench className="h-4 w-4" />}
            title="Tools"
            items={skills.tools}
          />
          <SkillCard
            icon={<Sparkles className="h-4 w-4" />}
            title="AI"
            items={skills.ai}
          />
        </div>
      </Container>
    </section>
  );
}

function SkillCard({
  icon,
  title,
  items,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-3xl glass neo p-6 transition hover:-translate-y-0.5 glass-hover">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5">
          {icon}
        </span>
        <p className="font-heading text-base font-semibold">{title}</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {items.map((s) => (
          <span
            key={s}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground transition hover:text-foreground"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
