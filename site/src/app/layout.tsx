import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { jsonLdScript, personJsonLd } from "@/lib/structuredData";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sahith Kasam — Frontend Developer",
    template: "%s · Sahith Kasam",
  },
  description:
    "Dark-first, performance-focused portfolio. Frontend developer crafting premium UI with React, Next.js, and TypeScript.",
  openGraph: {
    title: "Sahith Kasam — Frontend Developer",
    description:
      "Premium, modern portfolio showcasing projects, skills, and experience.",
  url: SITE_URL,
    siteName: "Sahith Kasam",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahith Kasam — Frontend Developer",
    description:
      "Premium, modern portfolio showcasing projects, skills, and experience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-body antialiased selection:bg-primary/30 selection:text-foreground`}
      >
        <ThemeProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={jsonLdScript(personJsonLd(SITE_URL))}
          />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
