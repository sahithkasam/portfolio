"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { profile } from "@/lib/data";

const words = ["clean UI", "fast apps", "real impact"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-130 w-130 -translate-x-1/2 rounded-full opacity-50 blur-3xl" />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, color-mix(in oklab, hsl(var(--grad-mid)) 35%, transparent), transparent 70%), radial-gradient(40% 35% at 10% 20%, color-mix(in oklab, hsl(var(--grad-start)) 35%, transparent), transparent 72%), radial-gradient(50% 40% at 90% 30%, color-mix(in oklab, hsl(var(--grad-end)) 25%, transparent), transparent 72%)",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,color-mix(in_oklab,white_14%,transparent)_1px,transparent_0)] bg-size-[22px_22px] opacity-[0.18]" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-muted-foreground"
            >
              <span className="h-2 w-2 rounded-full bg-[hsl(var(--primary))]" />
              Open to roles · 2025
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6 font-heading text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              {profile.name} · <span className="text-gradient">{profile.role}</span>
              <span className="block">I build web experiences that feel like <RotatingWord />.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 max-w-xl text-base leading-7 text-muted-foreground"
            >
              Fresher from {profile.location}. I build full-stack MERN apps and dabble in
              deep learning (CNN/YOLO) · with a strong focus on clean UI, REST APIs, and
              responsive UX.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button href="#projects">
                View Projects <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/resume.pdf" variant="secondary">
                Download Resume <Download className="h-4 w-4" />
              </Button>
            </motion.div>

            <div className="mt-10 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="glass rounded-full px-3 py-2">React</span>
              <span className="glass rounded-full px-3 py-2">Node/Express</span>
              <span className="glass rounded-full px-3 py-2">MongoDB</span>
              <span className="glass rounded-full px-3 py-2">CNN/YOLO</span>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl glass neo p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Highlights</p>
                <p className="text-xs text-muted-foreground">Fast · Clean · Polished</p>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Metric label="Full-stack" value="MERN" />
                <Metric label="CV work" value="99.3%" />
                <Metric label="CMS" value="Sanity" />
                <Metric label="Location" value="Hyderabad" />
              </div>
              <div className="mt-6 rounded-2xl bg-white/5 p-4">
                <p className="text-xs text-muted-foreground">Now building</p>
                <p className="mt-1 text-sm font-medium">
                  Full-stack apps with auth, dashboards, and clean REST APIs · plus
                  ML experiments for real-world impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div className="mt-16 border-t border-white/10" />
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/5 px-4 py-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-heading text-xl font-semibold tracking-tight">
        {value}
      </p>
    </div>
  );
}

function RotatingWord() {
  return (
    <span className="inline-flex w-[9.5ch] justify-start">
      <motion.span
        className="text-gradient"
        initial={false}
        animate={{ opacity: 1 }}
      >
        <motion.span
          key="word"
          className="inline-block"
          animate={{}}
        >
          <WordCycle />
        </motion.span>
      </motion.span>
    </span>
  );
}

function WordCycle() {
  return (
    <motion.span
      className="inline-block"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <span className="sr-only">clean UI</span>
      <CycleText />
    </motion.span>
  );
}

function CycleText() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(
      () => setI((v: number) => (v + 1) % words.length),
      2200,
    );
    return () => clearInterval(t);
  }, []);
  return (
    <motion.span
      key={words[i]}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.38 }}
      className="inline-block"
    >
      {words[i]}
    </motion.span>
  );
}
