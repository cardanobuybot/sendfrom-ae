import type { Metadata } from "next";
import { site } from "@/config/site";

type Page = {
  title: string;
  description: string;
  url: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
};

// Next replaces nested metadata rather than merging it. Set the same canonical
// URL and page-specific text on every surface, including deep links to articles.
export function pageMetadata(page: Page): Metadata {
  const { title, description, url } = page;
  const displayTitle = title.includes(site.name) ? title : `${title} · ${site.name}`;
  const image = { url: `${site.url}/og.png`, width: 1200, height: 630, alt: site.name };
  const details = page.type === "article"
    ? { type: "article" as const, publishedTime: page.publishedTime, modifiedTime: page.modifiedTime }
    : page.type === "profile" ? { type: "profile" as const } : { type: "website" as const };
  return {
    title: { absolute: displayTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      ...details,
      url, title: displayTitle, description, siteName: site.name, images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: displayTitle, description, images: [image.url],
    },
  };
}
