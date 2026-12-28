import { Band } from "@/components/band";
import { PageIntro } from "@/components/page-intro";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/site.config";

const { email, name } = siteConfig;

export const metadata = pageMetadata(
  "Affiliate Disclosure",
  `${name} currently has no affiliate links. How they will be labelled if that changes.`,
  "/affiliate-disclosure/",
);

// UPDATE: rewrite the introduction and the first section before publishing the
// first affiliate link, and name the programmes the site has joined.
export default function AffiliateDisclosurePage() {
  return (
    <>
      <PageIntro title="Affiliate Disclosure">
        There are currently no affiliate links on {name}.
      </PageIntro>

      <Band id="now" title="What that means">
        <p>
          An affiliate link pays the publisher a commission when someone buys
          through it. No link on this site does that today, so I earn nothing if you
          click a link or buy a tool mentioned in a guide.
        </p>
      </Band>

      <Band id="labels" title="If I add them later">
        <ul>
          <li>
            A note at the top of the guide will say that it contains affiliate links,
            before the first one appears.
          </li>
          <li>Each one will have “(affiliate link)” written beside it.</li>
          <li>
            This page will be updated first, and will name the programmes I’ve
            joined.
          </li>
        </ul>
      </Band>

      {email && (
        <Band id="questions" title="Questions">
          <p>
            If a link looks like it should be labelled and isn’t, email{" "}
            <a href={`mailto:${email}`}>{email}</a>.
          </p>
        </Band>
      )}
    </>
  );
}
