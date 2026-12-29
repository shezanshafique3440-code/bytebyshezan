import { Band } from "@/components/band";
import { DemoHire } from "@/components/demo-hire";
import { JsonLd } from "@/components/json-ld";
import Link from "@/components/link";
import { PageIntro } from "@/components/page-intro";
import { YourStore } from "@/components/your-store";
import { pageMetadata } from "@/lib/metadata";
import { calculatorPath, demoPath, yourStorePath } from "@/lib/paths";
import { breadcrumbData, webAppData } from "@/lib/structured-data";

const title = "Try it with your own text";
const description =
  "Paste a policy or FAQ, ask what customers ask, and see which questions your page can’t answer. It all stays in your browser.";

export const metadata = pageMetadata(title, description, yourStorePath);

export default function YourStorePage() {
  return (
    <>
      <JsonLd data={webAppData(title, description, yourStorePath)} />
      <JsonLd
        data={breadcrumbData([
          { name: "Home", path: "/" },
          { name: "Support chatbot demo", path: demoPath },
          { name: title, path: yourStorePath },
        ])}
      />
      <PageIntro title={title}>
        Paste a policy or FAQ from your site and ask it real customer questions. You’ll see
        what a chatbot could find there, and what your page leaves out.
      </PageIntro>

      <div className="wrap">
        <noscript>
          <p>This page needs JavaScript, because all of its work happens in your browser.</p>
        </noscript>
        <YourStore />
      </div>

      <Band id="how" title="How it works">
        <p>
          Your text is split at its headings and paragraphs. Each question is compared with
          every passage, and the best match is shown word for word. If no passage covers
          enough of the question, you get a fixed reply instead of a guess.
        </p>
        <p>
          There’s no AI model on this page. It matches words, everyday synonyms and typing
          slips, so a question worded very differently from your page can be missed. A full
          chatbot also searches by meaning and writes the reply in its own words.
        </p>
        <p>
          See the same steps in the <Link href={demoPath}>made-up shoe store demo</Link>, or{" "}
          <Link href={calculatorPath}>work out what a chatbot could save you</Link>.
        </p>
      </Band>

      <DemoHire title="Want this on your store?" />
    </>
  );
}
