import { Band } from "@/components/band";
import { DemoChat } from "@/components/demo-chat";
import { JsonLd } from "@/components/json-ld";
import Link from "@/components/link";
import { PageIntro } from "@/components/page-intro";
import { entries, modelCallsPerDay, questionsPerHour, storeName } from "@/lib/demo/store";
import { pageMetadata } from "@/lib/metadata";
import { demoPath } from "@/lib/paths";
import { breadcrumbData, webAppData } from "@/lib/structured-data";
import { hireHref } from "@/site.config";

const title = "Support chatbot demo";
const description =
  "Ask a made-up shoe store’s chatbot a question, see the source it used, and watch it refuse when the answer isn’t there.";

export const metadata = pageMetadata(title, description, demoPath);

export default function DemoPage() {
  return (
    <>
      <JsonLd data={webAppData(title, description, demoPath)} />
      <JsonLd
        data={breadcrumbData([
          { name: "Home", path: "/" },
          { name: title, path: demoPath },
        ])}
      />
      <PageIntro title={title}>
        Ask a question about {storeName}. The chatbot may use only the store’s 12 entries,
        and it says so when they don’t hold the answer.
      </PageIntro>

      <div className="wrap demo">
        <div>
          <p className="notice">
            <span className="highlight label">Demo</span>
            {storeName} is made up, and so are its products and policies. The chatbot can
            make mistakes. Please don’t enter personal information.
          </p>
          <noscript>
            <p>The chat needs JavaScript. You can still read the entries it uses.</p>
          </noscript>
          <DemoChat />
        </div>

        <section className="demo-entries" aria-labelledby="entries-title">
          <h2 id="entries-title">What the chatbot knows</h2>
          <p>Check any answer against these entries. It has nothing else to go on.</p>
          <dl>
            {entries.map(({ id, title, text }) => (
              <div key={id} id={`entry-${id}`} tabIndex={-1}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <Band id="how" title="What happens to a question">
        <ol>
          <li>
            <strong>Search.</strong> The question is compared with the 12 entries. This
            small demo matches words, common synonyms and typing slips. A real store’s
            chatbot would also search by meaning.
          </li>
          <li>
            <strong>Check the score.</strong> The score shows how much of the question the
            best entry covers.
          </li>
          <li>
            <strong>Answer or stop.</strong> If the score is high enough, the AI model gets
            only the matching entries and writes an answer. If not, you get a fixed reply
            and the model isn’t called.
          </li>
        </ol>
        <p>
          To keep costs down, each visitor can ask {questionsPerHour} questions an hour, and
          the model is called at most {modelCallsPerDay} times a day. Your questions aren’t
          saved on this site. The <Link href="/privacy/#demo">Privacy Policy</Link> explains
          who handles them.
        </p>
        <p>
          I explain the approach in{" "}
          <Link href="/guides/rag-explained-ecommerce-example/">
            RAG explained with a real ecommerce example
          </Link>
          .
        </p>
      </Band>

      {hireHref && (
        <section className="moment on-yellow" aria-labelledby="demo-hire-title">
          <div className="wrap moment-hire">
            <h2 id="demo-hire-title">Want this for your store?</h2>
            <div>
              <p>
                I build chatbots that answer from your own policies and products, and pass
                customers to you when they can’t.
              </p>
              <Link className="button" href={hireHref}>
                Hire me
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
