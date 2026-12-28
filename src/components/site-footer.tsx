import Link from "next/link";
import { siteConfig, socialLinks } from "@/site.config";
import { Wordmark } from "./wordmark";

export function SiteFooter() {
  const { author, email, name, nav, tagline } = siteConfig;
  const hasContact = email !== "" || socialLinks.length > 0;

  return (
    <footer className="site-footer">
      <div className="wrap site-footer-columns">
        <div className="site-footer-intro">
          <Link href="/" className="wordmark">
            <Wordmark />
          </Link>
          <p>{tagline}.</p>
        </div>
        <nav aria-label="Footer">
          <h2>Read</h2>
          <ul>
            {nav.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {hasContact && (
          <div>
            <h2>Contact</h2>
            <ul>
              {email && (
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
              {socialLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} rel="me">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="site-footer-legal">
          © {new Date().getFullYear()} {author.name}. {name} is written in {author.location}.
        </p>
      </div>
    </footer>
  );
}
