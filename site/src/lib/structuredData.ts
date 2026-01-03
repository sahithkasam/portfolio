import type { Metadata } from "next";
import { profile } from "@/lib/data";

export function personJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin].filter(Boolean),
  };
}

export function jsonLdScript(data: unknown) {
  return {
    __html: JSON.stringify(data),
  };
}

export function withCanonical(metadata: Metadata, canonical: string): Metadata {
  return {
    ...metadata,
    alternates: {
      ...(metadata.alternates || {}),
      canonical,
    },
  };
}
