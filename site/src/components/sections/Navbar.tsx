"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useReducedMotion } from "@/lib/useReducedMotion";

const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export function Navbar() {
  const [active, setActive] = useState<(typeof sections)[number]["id"]>(
    "about",
  );
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  const observers = useMemo(() => new Map<string, IntersectionObserver>(), []);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY && y > 120);
      lastY = y;

      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
      setProgress(Math.min(1, Math.max(0, y / max)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) setActive(id);
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0.02 },
      );
      obs.observe(el);
      observers.set(id, obs);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
      observers.clear();
    };
  }, [observers]);

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 top-3 z-50 transition-transform duration-300",
        hidden && !reducedMotion ? "-translate-y-24" : "translate-y-0",
      )}
    >
      <div className="pointer-events-auto mx-auto w-[min(1100px,calc(100%-24px))] rounded-2xl glass neo">
        <div className="flex items-center justify-between px-4 py-3 sm:px-5">
          <Link
            href="#top"
            className="font-heading text-sm font-semibold tracking-tight"
          >
            Sahith<span className="text-gradient">.</span>
          </Link>

          <nav className="hidden items-center gap-1 sm:flex">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={cn(
                  "rounded-full px-3 py-2 text-xs font-medium text-muted-foreground transition hover:text-foreground hover:bg-white/5",
                  active === s.id && "text-foreground",
                )}
              >
                {s.label}
              </a>
            ))}
            <Link
              href="/projects"
              className="rounded-full px-3 py-2 text-xs font-medium text-muted-foreground transition hover:text-foreground hover:bg-white/5"
            >
              Case Studies
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button href="#projects" variant="ghost" className="hidden sm:inline-flex">
              View work
            </Button>
            <Button href="/resume.pdf" className="text-xs" variant="secondary">
              Resume
            </Button>
          </div>
        </div>

        <div className="h-px w-full bg-white/10">
          <div
            className="h-px bg-[linear-gradient(90deg,hsl(var(--grad-start)),hsl(var(--grad-mid)),hsl(var(--grad-end)))]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
