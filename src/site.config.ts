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

  /** Public contact address. Shown in the footer and the About section. */
  email: "",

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
    { label: "For business", href: "/#business" },
    { label: "For developers", href: "/#developers" },
    { label: "About", href: "/#about" },
  ],
};

export const socialLinks = Object.entries(siteConfig.social)
  .filter(([, href]) => href !== "")
  .map(([label, href]) => ({ label, href }));
