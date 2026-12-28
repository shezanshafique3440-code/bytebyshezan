import type { Metadata } from "next";
import { siteConfig, siteUrl } from "@/site.config";

export const homeTitle = `${siteConfig.name}: ${siteConfig.tagline}`;

export const shareImage = {
  path: "/share-image.png",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}. ${siteConfig.tagline}.`,
};

type Article = {
  type: "article";
  publishedTime: string;
  modifiedTime: string;
  authors: string[];
  section: string;
};

/**
 * Everything a page needs for search engines and link previews. The path needs a
 * slash at both ends, and an empty title means the homepage. Tags that need a full
 * address are left out until the site's `url` is set, because Next.js would
 * otherwise fill in a localhost one.
 */
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  article?: Article,
): Metadata {
  const shareTitle = title || homeTitle;
  const images = siteUrl
    ? [
        {
          url: siteUrl + shareImage.path,
          width: shareImage.width,
          height: shareImage.height,
          alt: shareImage.alt,
        },
      ]
    : undefined;

  return {
    title: title || { absolute: homeTitle },
    description,
    alternates: siteUrl
      ? {
          canonical: siteUrl + path,
          types: {
            "application/rss+xml": [
              { url: `${siteUrl}/feed.xml`, title: `${siteConfig.name} guides` },
            ],
          },
        }
      : undefined,
    openGraph: {
      ...(article ?? { type: "website" }),
      siteName: siteConfig.name,
      title: shareTitle,
      description,
      url: siteUrl ? siteUrl + path : undefined,
      images,
    },
    twitter: {
      card: siteUrl ? "summary_large_image" : "summary",
      title: shareTitle,
      description,
      images,
    },
  };
}
