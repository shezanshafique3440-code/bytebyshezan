import { calculatorPath, demoPath, storeChatbotPath, yourStorePath } from "./lib/paths";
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

  /**
   * Full live address, such as "https://" followed by your domain, with no path.
   * While blank, the build leaves out everything that needs a full address:
   * canonical links, share images, sitemap.xml, feed.xml and some structured data.
   */
  // Temporary workers.dev address until there is a custom domain. See "Hosting" in README.md.
  url: "https://bytebyshezan.shezannn654.workers.dev",

  /**
   * Google Search Console verification code, shown in the homepage head.
   * Keep it: removing it can end Search Console access.
   */
  googleVerification: "5HVp3j6yr1KMeGjXYPmlCHMXORLw6FGqYdgrpHXT6-I",

  /** Public contact address. Shown in the footer, the About section and "Hire me". */
  email: "shezanshafique3440@gmail.com",

  /** WhatsApp number with country code, such as "+92 300 0000000". */
  whatsapp: "",

  /**
   * Starting price of the online store chatbot, such as "$500". While blank, the service
   * page says "Fixed quote after a short discussion".
   */
  storeChatbotPrice: "",

  /** Path of the Hire me page. While blank, "Hire me" links to the email. */
  hirePage: "/hire/",

  author: {
    name: "Shezan Shafique",
    role: "Freelance full stack web developer and AI engineer",
    location: "Islamabad",
    country: "Pakistan",
    brand: "DevCraft by Shezan",
    study: {
      subject: "Artificial Intelligence",
      university: "Shifa Tameer-e-Millat University",
      city: "Islamabad",
      started: "March 2024",
    },
  },

  /** Full profile URLs. */
  social: {
    GitHub: "https://github.com/shezanshafique3440-code",
    LinkedIn: "https://www.linkedin.com/in/shezan-shafique-676837436",
    X: "",
    YouTube: "",
  },

  /** Header menu. Keep it short: the footer and the All guides page list the topics. */
  nav: [
    { label: "Demo", href: demoPath },
    { label: "Services", href: storeChatbotPath },
    { label: "Projects", href: "/projects/" },
    { label: "Guides", href: "/guides/" },
    { label: "About", href: "/about/" },
  ],

  footerGuides: [
    { label: "All guides", href: "/guides/" },
    ...topics.map(({ name, slug }) => ({ label: name, href: `/topics/${slug}/` })),
    { label: "Search", href: "/search/" },
  ],

  footerNav: [
    { label: "Online store chatbots", href: storeChatbotPath },
    { label: "Projects", href: "/projects/" },
    { label: "Chatbot cost calculator", href: calculatorPath },
    { label: "Chatbot demo", href: demoPath },
    { label: "Try your own text", href: yourStorePath },
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
    { label: "Privacy Policy", href: "/privacy/" },
    { label: "Affiliate Disclosure", href: "/affiliate-disclosure/" },
  ],
};

function getSiteUrl(): string {
  const { url } = siteConfig;
  if (!url) return "";
  const parsed = URL.canParse(url) ? new URL(url) : null;
  if (parsed?.protocol !== "https:" || parsed.origin !== url.replace(/\/$/, "")) {
    throw new Error(
      `src/site.config.ts: "url" is "${url}", but must be only https:// and your domain, in lowercase, with no path`,
    );
  }
  return parsed.origin;
}

/** The live address without a trailing slash, or "" while it isn't set. */
export const siteUrl = getSiteUrl();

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

/** The first word of a CamelCase name, which the logo highlights. */
export const firstWord = (name: string) => name.match(/^[A-Z][a-z]+/)?.[0] ?? "";
