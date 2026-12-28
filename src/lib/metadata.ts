import type { Metadata } from "next";
import { siteConfig } from "@/site.config";

/** Title, description and canonical address for a page. The path needs both slashes. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: siteConfig.url ? { canonical: path } : undefined,
  };
}
