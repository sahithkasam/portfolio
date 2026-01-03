"use client";

import { useMemo, useState } from "react";
import { Copy, Github, Linkedin, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { profile } from "@/lib/data";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [message, setMessage] = useState("");

  const email = useMemo(() => profile.email, []);

  async function copyEmail() {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Contact"
          title="Let’s build something that feels premium"
          description="I’m open to internships and frontend roles. If you’re hiring, I’ll respond quickly."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl glass neo p-6">
            <form
              className="space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                setError(null);
                setStatus("loading");

                try {
                  const res = await fetch("/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      name,
                      email: fromEmail,
                      message,
                    }),
                  });

                  if (!res.ok) {
                    const data = (await res.json().catch(() => null)) as
                      | { error?: string }
                      | null;
                    throw new Error(data?.error || "Failed to send");
                  }

                  setStatus("success");
                  setName("");
                  setFromEmail("");
                  setMessage("");
                  setTimeout(() => setStatus("idle"), 1800);
                } catch (err) {
                  setStatus("error");
                  setError(err instanceof Error ? err.message : "Failed to send");
                }
              }}
            >
              <Field
                label="Name"
                placeholder="Your name"
                value={name}
                onChange={setName}
              />
              <Field
                label="Email"
                placeholder="you@company.com"
                type="email"
                value={fromEmail}
                onChange={setFromEmail}
              />
              <Field
                label="Message"
                placeholder="Tell me about the role…"
                textarea
                value={message}
                onChange={setMessage}
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-2xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-95 disabled:opacity-60 focus-ring"
              >
                {status === "loading"
                  ? "Sending…"
                  : status === "success"
                    ? "Sent"
                    : "Send message"}
              </button>

              {error ? (
                <p className="text-xs text-red-300">{error}</p>
              ) : (
                <p className="text-xs text-muted-foreground">
                  Uses <code className="text-foreground">/api/contact</code>. In
                  production, set <code className="text-foreground">RESEND_API_KEY</code>
                  and <code className="text-foreground">CONTACT_TO_EMAIL</code>.
                </p>
              )}
            </form>
          </div>

          <div className="rounded-3xl glass neo p-6">
            <p className="text-sm text-muted-foreground">
              Prefer email? Copy it instantly:
            </p>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span className="text-sm font-medium">{email}</span>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-xs text-muted-foreground transition hover:text-foreground focus-ring"
              >
                <Copy className="h-4 w-4" /> {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="mt-6 grid gap-3">
              <Social href={profile.github} icon={<Github className="h-4 w-4" />}>
                GitHub
              </Social>
              <Social
                href={profile.linkedin}
                icon={<Linkedin className="h-4 w-4" />}
              >
                LinkedIn
              </Social>
              <Social href={`mailto:${email}`} icon={<Mail className="h-4 w-4" />}>
                Email
              </Social>
            </div>

            <p className="mt-6 text-xs text-muted-foreground">
              Tip: Update links in <code className="text-foreground">src/lib/data.ts</code>.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  textarea,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      {textarea ? (
        <textarea
          rows={5}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:ring-0 focus:border-white/20"
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:ring-0 focus:border-white/20"
        />
      )}
    </label>
  );
}

function Social({
  href,
  icon,
  children,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm transition hover:-translate-y-0.5 glass-hover"
    >
      <span className="inline-flex items-center gap-2">
        {icon}
        {children}
      </span>
      <span className="text-xs text-muted-foreground">Open</span>
    </a>
  );
}
