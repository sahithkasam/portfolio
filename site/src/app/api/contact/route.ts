import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Payload = {
  name: string;
  email: string;
  message: string;
};

function isEmail(s: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = body?.name?.trim();
  const email = body?.email?.trim();
  const message = body?.message?.trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Missing name/email/message" },
      { status: 400 },
    );
  }

  if (!isEmail(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  // Resend-ready implementation (kept dependency-free by default).
  // If you add Resend:
  //   npm i resend
  // and set env vars:
  //   RESEND_API_KEY=...
  //   CONTACT_TO_EMAIL=you@domain.com
  // then replace this block with actual send.

  const toEmail = process.env.CONTACT_TO_EMAIL;
  const hasProvider = Boolean(process.env.RESEND_API_KEY && toEmail);

  if (!hasProvider) {
    // In dev / without provider, accept the request so the UX works.
    return NextResponse.json({ ok: true, mocked: true }, { status: 200 });
  }

  // Dynamic import to avoid bundling when not configured.
  const { Resend } = await import("resend");
  const resend = new Resend(process.env.RESEND_API_KEY!);

  await resend.emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to: [toEmail!],
    replyTo: email,
    subject: `Portfolio message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });

  return NextResponse.json({ ok: true, mocked: false }, { status: 200 });
}
