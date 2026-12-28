import { topics } from "./lib/topics";

/**
 * Everything about the site's identity lives here.
 * Leave a value as "" and the site hides whatever depends on it.
 */
export const siteConfig = {
  name: "ByteByShezan",
  tagline: "Practical AI guides for small businesses and new developers",
  description:
    "Practical AI guides for small business owners and beginner developers, by Shezan Shafique.",

  /** Full live address with https:// and no trailing slash. Used for canonical and social URLs. */
  url: "",

  /** Public contact address. Shown in the footer, the About section and "Hire me". */
  email: "shezanshafique3440@gmail.com",

  /** Path of the Hire me page, such as "/hire/". While blank, "Hire me" links to the email. */
  hirePage: "",

  author: {
    name: "Shezan Shafique",
    role: "Freelance full stack developer and AI engineer",
    location: "Islamabad",
  },

  /** Full profile URLs. */
  social: {
    GitHub: "",
    LinkedIn: "",
    X: "",
    YouTube: "",
  },

  nav: [
    { label: "All guides", href: "/guides/" },
    ...topics.map(({ name, slug }) => ({ label: name, href: `/topics/${slug}/` })),
    { label: "About", href: "/#about" },
    { label: "Search", href: "/search/" },
  ],
};

export const socialLinks = Object.entries(siteConfig.social)
  .filter(([, href]) => href !== "")
  .map(([label, href]) => ({ label, href }));

export const hireHref =
  siteConfig.hirePage ||
  (siteConfig.email &&
    `mailto:${siteConfig.email}?subject=${encodeURIComponent("Project enquiry")}`);
