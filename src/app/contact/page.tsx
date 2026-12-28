import Link from "@/components/link";
import { Band } from "@/components/band";
import { PageIntro } from "@/components/page-intro";
import { pageMetadata } from "@/lib/metadata";
import { hireHref, siteConfig, socialLinks, whatsappHref } from "@/site.config";

const { author, email, name, whatsapp } = siteConfig;

export const metadata = pageMetadata(
  "Contact",
  `Contact ${author.name} about a ${name} guide, a mistake you’ve found or a project you have in mind.`,
  "/contact/",
);

export default function ContactPage() {
  return (
    <>
      <PageIntro title="Contact me">
        Ask about a guide, report a mistake or tell me about a project.
      </PageIntro>

      {email && (
        <Band id="email" title="Email">
          <p>
            <a href={`mailto:${email}`}>{email}</a>
          </p>
          <p>
            If you’re writing about a guide, include its title so I know which one
            you mean.
          </p>
        </Band>
      )}

      {whatsappHref && (
        <Band id="whatsapp" title="WhatsApp">
          <p>
            <a href={whatsappHref}>{whatsapp}</a>
          </p>
        </Band>
      )}

      {socialLinks.length > 0 && (
        <Band id="profiles" title="Profiles">
          <ul>
            {socialLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} rel="me">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Band>
      )}

      {hireHref && (
        <Band id="project" title="Have a project in mind?">
          <p>
            <Link href={`${hireHref}#first-message`}>
              See what to include in your first message
            </Link>
            . It helps me understand the job sooner.
          </p>
        </Band>
      )}
    </>
  );
}
