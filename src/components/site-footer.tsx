import Link from "@/components/link";
import { hireHref, siteConfig, siteUrl, socialLinks, whatsappHref } from "@/site.config";
import { Wordmark } from "./wordmark";

export function SiteFooter() {
  const { author, email, footerNav, name, nav, tagline } = siteConfig;
  const hasContact = email !== "" || whatsappHref !== "" || socialLinks.length > 0;

  return (
    <footer className="site-footer">
      <div className="wrap site-footer-columns">
        <div className="site-footer-intro">
          <Link href="/" className="wordmark">
            <Wordmark />
          </Link>
          <p>{tagline}.</p>
        </div>
        <nav aria-label="Guides and pages">
          <h2>Read</h2>
          <ul>
            {nav.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Contact and policies">
          <h2>Site</h2>
          <ul>
            {hireHref && (
              <li>
                <Link href={hireHref}>Hire me</Link>
              </li>
            )}
            {footerNav.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
            {siteUrl && (
              <li>
                <a href="/feed.xml">RSS feed</a>
              </li>
            )}
          </ul>
        </nav>
        {hasContact && (
          <div>
            <h2>Get in touch</h2>
            <ul>
              {email && (
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
              {whatsappHref && (
                <li>
                  <a href={whatsappHref}>WhatsApp</a>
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
