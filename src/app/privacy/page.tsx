import Link from "@/components/link";
import { Band } from "@/components/band";
import { PageIntro } from "@/components/page-intro";
import { questionsPerHour } from "@/lib/demo/store";
import { calculatorPath, demoPath, yourStorePath } from "@/lib/paths";
import { formatDate } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig, whatsappHref } from "@/site.config";

const { author, email, name } = siteConfig;

export const metadata = pageMetadata(
  "Privacy Policy",
  `What ${name} stores, what it doesn’t, and what happens when you get in touch.`,
  "/privacy/",
);

// UPDATE: change this date whenever the policy below changes.
const updated = "2026-12-29";

export default function PrivacyPage() {
  return (
    <>
      <PageIntro title="Privacy Policy">
        This site has no accounts, analytics, ads or newsletter, and it doesn’t set
        cookies. Only the shoe store demo sends what you type to a server.
      </PageIntro>

      {/*
        UPDATE: the summary above must stay true. When you add one of these, take
        it out of the summary and add a section for it below:

        - Analytics: name the provider, what it collects, whether it uses cookies,
          how long data is kept and how to opt out.
        - Ads: name the network, its cookies and personalisation, and how visitors
          give or refuse consent. Ad networks often require specific wording.
        - Newsletter: name the service, what you collect (such as the email
          address), why, and how to unsubscribe.
        - A form that sends data, or embedded content (video, maps, social posts): say
          what is sent and to whom.

        Some of these need consent before they load. Check the rules that apply to
        your visitors.
      */}

      <Band id="who" title="Who runs this site">
        <p>
          {name} is run by {author.name} in {author.location}, {author.country}.
          {email && (
            <>
              {" "}
              For any privacy question, email <a href={`mailto:${email}`}>{email}</a>.
            </>
          )}
        </p>
      </Band>

      {/* UPDATE: list every new localStorage, sessionStorage or cookie value here. */}
      <Band id="browser" title="What’s saved in your browser">
        <p>
          If you use the light and dark mode button, your choice is saved in your
          browser’s local storage under the name “theme”. It stays on your device
          and isn’t sent to me. Clearing this site’s data in your browser removes it.
        </p>
        <p>Nothing is saved there if you never use the button.</p>
      </Band>

      {/* UPDATE: change this if search starts using an outside service. */}
      <Band id="search" title="Search">
        <p>
          <Link href="/search/">Search</Link> runs in your browser. Your words
          aren’t sent anywhere as you type.
        </p>
        <p>
          They are added to the page address so you can share or return to a search, and
          when you search from the Guides page.
          That means they can appear in your browser history, and reaching the page
          again through that address sends them to Cloudflare, which hosts the site.
        </p>
      </Band>

      {/*
        UPDATE: change this if the demo starts saving questions, changes its AI provider
        or turns on Cloudflare logging (see "observability" in wrangler.jsonc).
      */}
      <Band id="demo" title="Shoe store chatbot demo">
        <p>
          When you type a question in the <Link href={demoPath}>chatbot demo</Link>, it’s
          sent to a small program that runs on Cloudflare, which looks for a matching store
          entry. The example questions aren’t sent anywhere.
        </p>
        <p>
          The demo can work with or without an AI provider, and the note under each answer
          says whether an AI model wrote it. Without one, your question goes no further than
          Cloudflare. With one, a question that matches the store’s entries is passed to
          Anthropic or OpenAI to write the answer.
        </p>
        <p>
          I don’t save or log questions or answers. Cloudflare, and the AI provider if one
          is used, process them for me and may keep them for a time under their own
          policies: <a href="https://www.anthropic.com/legal/privacy">Anthropic’s</a> and{" "}
          <a href="https://openai.com/policies/privacy-policy/">OpenAI’s</a>. Please don’t
          enter personal information.
        </p>
        <p>
          To limit each visitor to {questionsPerHour} questions an hour, the program keeps
          a scrambled code made from your IP address, with the times of your questions. Each
          time is deleted after about an hour. A daily count of model calls is kept too, with
          nothing about who made them.
        </p>
      </Band>

      {/* UPDATE: change this if any of these starts saving or sending what people type. */}
      <Band id="tools" title="Tools that stay in your browser">
        <p>
          On <Link href={yourStorePath}>Try it with your own text</Link>, the text you paste,
          your questions and the list of gaps never leave your browser tab. There’s no AI
          provider on that page.
        </p>
        <p>
          What you type in the{" "}
          <Link href={calculatorPath}>chatbot cost calculator</Link> and the message
          builder on the Hire me page stays in the page. The site doesn’t save it or send
          it anywhere, and it’s gone when you close or reload the page.
        </p>
        <p>
          The message builder passes your message on only when you choose to: “Copy
          message” puts it on your clipboard, and “Open in email”
          {whatsappHref && " or “Open in WhatsApp”"} hands it to that app. You decide
          whether to send it.
        </p>
      </Band>

      {/*
        UPDATE: change this if the site moves off Cloudflare. Also update the page if
        you turn on Cloudflare features that measure visitors or set cookies, such as
        Web Analytics or bot protection.
      */}
      <Band id="hosting" title="Hosting logs">
        <p>
          This site is hosted by Cloudflare. Its servers receive your IP address,
          browser type and the address of each page you open, and may keep them in
          logs for security and to run the service. If something fails to load, your
          browser may also send Cloudflare a short error report.{" "}
          <a href="https://www.cloudflare.com/privacypolicy/">
            Cloudflare’s privacy policy
          </a>{" "}
          explains how it handles that information.
        </p>
        <p>
          Fonts and other files come from the same place as the site. No page
          loads content from another company.
        </p>
      </Band>

      {/* UPDATE: change the provider if the address in site.config.ts moves off Gmail. */}
      <Band id="contact" title={whatsappHref ? "Email and WhatsApp" : "Email"}>
        <p>
          If you email me, I receive your address, your message and anything you
          attach. I use them to reply and to discuss the work you asked about. The
          messages are stored in Gmail, so Google also processes them.
        </p>
        {whatsappHref && (
          <p>
            If you message me on WhatsApp, I see your number, your profile details
            and your messages. WhatsApp handles them under its own privacy policy.
          </p>
        )}
        <p>
          You can ask me what I hold about you, or ask me to correct or delete it.
        </p>
      </Band>

      <Band id="links" title="Links to other sites">
        <p>
          The LinkedIn and WhatsApp buttons on guides are ordinary links. Nothing is sent
          to those companies until you open one. It then passes them the guide’s address
          and, for WhatsApp, its title.
        </p>
        <p>
          This site links to other websites. Those sites have their own privacy
          policies.
        </p>
      </Band>

      <Band id="changes" title="Changes to this policy">
        <p>
          I’ll update this page before adding anything that changes how your data is
          handled.
        </p>
        <p className="meta">
          Last updated <time dateTime={updated}>{formatDate(updated)}</time>
        </p>
      </Band>
    </>
  );
}
