import { siteConfig, siteUrl, socialLinks } from "@/site.config";
import { authorPhoto } from "@/lib/author-photo";
import type { Guide } from "./guides";
import { calculatorPath } from "./chatbot-cost";
import { shareImage } from "./metadata";
import type { Project } from "./projects";

const context = "https://schema.org";
const { author } = siteConfig;

/** Short form of the author, for use inside other data. */
const authorReference = {
  "@type": "Person",
  name: author.name,
  ...(siteUrl && { url: `${siteUrl}/about/` }),
};

export function personData() {
  return {
    "@context": context,
    ...authorReference,
    ...(siteUrl && { image: siteUrl + authorPhoto.src }),
    jobTitle: author.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: author.location,
      addressCountry: author.country,
    },
    brand: { "@type": "Brand", name: author.brand },
    // Not `alumniOf`, which is for a course that has finished.
    affiliation: { "@type": "CollegeOrUniversity", name: author.study.university },
    ...(siteConfig.email && { email: siteConfig.email }),
    ...(socialLinks.length > 0 && { sameAs: socialLinks.map(({ href }) => href) }),
  };
}

/** Identifies the site by its address, so there is nothing to say without one. */
export function websiteData() {
  if (!siteUrl) return null;
  return {
    "@context": context,
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.description,
    url: `${siteUrl}/`,
    inLanguage: "en",
    author: authorReference,
  };
}

export function guideData(guide: Guide) {
  return {
    "@context": context,
    "@type": "BlogPosting",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.date,
    dateModified: guide.updated,
    articleSection: guide.topic.name,
    inLanguage: "en",
    author: authorReference,
    ...(siteUrl && {
      mainEntityOfPage: `${siteUrl}/guides/${guide.slug}/`,
      image: siteUrl + shareImage.path,
    }),
  };
}

export function projectData({ name, description, slug }: Project) {
  return {
    "@context": context,
    "@type": "CreativeWork",
    name,
    description,
    inLanguage: "en",
    creator: authorReference,
    ...(siteUrl && { url: `${siteUrl}/projects/${slug}/` }),
  };
}

export function calculatorData(name: string, description: string) {
  return {
    "@context": context,
    "@type": "WebApplication",
    name,
    description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: "en",
    creator: authorReference,
    ...(siteUrl && { url: siteUrl + calculatorPath }),
  };
}

/** Breadcrumbs are a list of addresses, so they also need the site's. */
export function breadcrumbData(trail: { name: string; path: string }[]) {
  if (!siteUrl) return null;
  return {
    "@context": context,
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: siteUrl + path,
    })),
  };
}
