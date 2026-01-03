import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="About"
          title="A full-stack builder with a product mindset"
          description="I’m a CSE student (VIT-AP) who enjoys turning ideas into shipped projects. I build MERN apps with clean REST APIs and responsive UI, and I also explore deep learning for computer vision." 
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl glass neo p-6 lg:col-span-2">
            <p className="text-sm leading-7 text-muted-foreground">
              I’m most confident in React + Node/Express + MongoDB, and I like
              building end-to-end features: auth, dashboards, CRUD flows, and
              deployment-ready code. Recent work includes a Hostel Management System,
              a Pinterest-style Social Media App using Sanity, and a Traffic Sign
              Detection pipeline (YOLO + CNN).
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Stat label="Focus" value="MERN" />
              <Stat label="Also" value="Deep Learning" />
              <Stat label="Strength" value="REST + UI" />
            </div>
          </div>
          <div className="rounded-3xl glass neo p-6">
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
              What you get
            </p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>• Clean, responsive UI (React + Tailwind)</li>
              <li>• Practical backend skills (Node/Express, JWT, MongoDB)</li>
              <li>• Real projects with measurable outcomes</li>
              <li>• Strong fundamentals and fast learning curve</li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/5 px-4 py-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-heading text-lg font-semibold tracking-tight">
        {value}
      </p>
    </div>
  );
}
