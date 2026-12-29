import { Band } from "@/components/band";
import { ChatbotCalculator } from "@/components/chatbot-calculator";
import { JsonLd } from "@/components/json-ld";
import Link from "@/components/link";
import { PageIntro } from "@/components/page-intro";
import { calculatorPath, storeChatbotPath, yourStorePath } from "@/lib/paths";
import { getGuides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbData, webAppData } from "@/lib/structured-data";
import { hireHref } from "@/site.config";

const title = "Chatbot cost calculator";
const description =
  "Estimate the hours a chatbot could save, what that time is worth, and when a custom build would pay for itself.";

export const metadata = pageMetadata(title, description, calculatorPath);

export default async function CalculatorPage() {
  const guides = (await getGuides()).filter(({ calculator }) => calculator);
  return (
    <>
      <JsonLd data={webAppData(title, description, calculatorPath)} />
      <JsonLd
        data={breadcrumbData([
          { name: "Home", path: "/" },
          { name: title, path: calculatorPath },
        ])}
      />
      <PageIntro title={title}>
        See whether a chatbot could save you more than it costs. Your numbers stay in
        your browser and disappear when you leave the page.
      </PageIntro>

      <div className="wrap">
        <noscript>
          <p>
            The calculator needs JavaScript to update. You can still work it out by hand
            with the formulas below.
          </p>
        </noscript>
        <ChatbotCalculator />
      </div>

      <Band id="formulas" title="How the numbers work">
        <h3>Hours saved</h3>
        <p>
          Take your conversations, keep only the share the bot could handle, and multiply
          by the minutes each one takes. Divide by 60 to turn minutes into hours.
        </p>
        <p>
          Example: 200 conversations × 60% × 4 minutes ÷ 60 = 8 hours.
        </p>
        <h3>Monthly gain or loss</h3>
        <p>
          Multiply the hours by what an hour is worth, then take away the monthly tool
          price.
        </p>
        <p>Example: 8 hours × $20 − $50 = $110 gain.</p>
        <h3>Break-even point</h3>
        <p>
          Take the custom running cost away from the ready-made price. That’s what custom
          saves each month. Divide the build quote by it to get the number of months.
        </p>
        <p>
          Example: $2,400 ÷ ($300 − $40) = about 9.2 months. If custom doesn’t cost less
          each month, it never pays for itself on cost.
        </p>
      </Band>

      <Band id="missing" title="What it leaves out">
        <ul>
          <li>The time it takes to set up the bot, check its answers and update it</li>
          <li>What a wrong answer could cost you</li>
          <li>Anything customers gain from a faster reply</li>
        </ul>
        <p>
          Amounts are shown in dollars, but you can use any currency if you use the same
          one throughout.
        </p>
      </Band>

      <Band id="next" title="What next?">
        {guides.length > 0 && (
          <ul>
            {guides.map(({ slug, title }) => (
              <li key={slug}>
                <Link href={`/guides/${slug}/`}>{title}</Link>
              </li>
            ))}
          </ul>
        )}
        <p>
          <Link href={yourStorePath}>Try a chatbot’s search on your own text</Link> to see
          which customer questions your pages already answer, or see{" "}
          <Link href={storeChatbotPath}>what a store chatbot from me includes</Link>.
        </p>
        <p>
          If the numbers look promising, tell me what your customers ask and I’ll tell you
          whether a chatbot suits it.
        </p>
        {hireHref && (
          <Link className="button" href={hireHref}>
            Hire me
          </Link>
        )}
      </Band>
    </>
  );
}
