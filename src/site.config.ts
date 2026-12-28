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

  /** WhatsApp number with country code, such as "+92 300 0000000". */
  whatsapp: "",

  /** Path of the Hire me page. While blank, "Hire me" links to the email. */
  hirePage: "/hire/",

  author: {
    name: "Shezan Shafique",
    role: "Freelance full stack developer and AI engineer",
    location: "Islamabad",
    country: "Pakistan",
    brand: "DevCraft by Shezan",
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
    { label: "About", href: "/about/" },
    { label: "Search", href: "/search/" },
  ],

  footerNav: [
    { label: "Contact", href: "/contact/" },
    { label: "Privacy Policy", href: "/privacy/" },
    { label: "Affiliate Disclosure", href: "/affiliate-disclosure/" },
  ],
};

export const socialLinks = Object.entries(siteConfig.social)
  .filter(([, href]) => href !== "")
  .map(([label, href]) => ({ label, href }));

/** An email link with the subject filled in, or "" when there is no email. */
export function mailHref(subject: string): string {
  const { email } = siteConfig;
  return email && `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export const hireHref = siteConfig.hirePage || mailHref("Project enquiry");

function getWhatsappHref(): string {
  const { whatsapp } = siteConfig;
  if (!whatsapp) return "";
  const digits = whatsapp.replace(/[\s()+-]/g, "");
  if (!/^[1-9]\d{7,14}$/.test(digits)) {
    throw new Error(
      `src/site.config.ts: "whatsapp" is "${whatsapp}", but must be a full number with country code, like "+92 300 0000000"`,
    );
  }
  return `https://wa.me/${digits}`;
}

export const whatsappHref = getWhatsappHref();
