import Link from "@/components/link";
import { Band } from "@/components/band";
import { PageIntro } from "@/components/page-intro";
import { SelectedProjects } from "@/components/selected-projects";
import { pageMetadata } from "@/lib/metadata";
import { mailHref, siteConfig, whatsappHref } from "@/site.config";

const { author } = siteConfig;

export const metadata = pageMetadata(
  "Hire me",
  `Hire ${author.name} for AI chatbots, AI automation and full stack web apps. See what you receive and how a project works.`,
  "/hire/",
);

const services = [
  {
    id: "chatbots",
    name: "AI chatbots trained on your business data",
    suits:
      "Businesses that answer the same questions again and again, and already have the answers written down in documents, web pages or a price list.",
    receives: [
      "A chatbot that answers from the material you provide",
      "The chatbot added to your website or app",
      "A set reply for questions it can’t answer, such as passing them to you",
      "Instructions for updating the material it uses",
    ],
  },
  {
    id: "automation",
    name: "AI automation",
    suits:
      "Teams that spend time on repeated work with text, such as sorting messages, pulling details out of documents or preparing first drafts.",
    receives: [
      "One agreed task automated from start to finish",
      "Connections to the tools you already use, where they allow it",
      "A step for a person to check the output where mistakes would matter",
      "A written explanation of how it works and how to switch it off",
    ],
  },
  {
    id: "web-apps",
    name: "Full stack web apps",
    suits:
      "Founders and businesses that need a working website, dashboard, booking system or internal tool, with or without AI in it.",
    receives: [
      "A web app that works on phones and computers",
      "The front end, the server and the database, if the project needs them",
      "The app put online at an address you control",
      "The source code and setup notes",
    ],
  },
];

const steps = [
  { name: "Discuss", detail: "You tell me what you need. I ask questions until the problem is clear." },
  { name: "Scope and quote", detail: "I write down what will be built, what won’t, and what it costs. Work starts once you agree." },
  { name: "Build", detail: "I build in small parts and show you progress as I go." },
  { name: "Test", detail: "We both try it with realistic examples, and I fix the problems we find." },
  { name: "Launch", detail: "I put it live and hand over the agreed files and instructions." },
];

export default function HirePage() {
  const mail = mailHref("Project enquiry");
  return (
    <>
      <PageIntro title="Hire me to build it">
        I build AI chatbots, automations and full stack web apps. I work remotely
        from {author.location}, {author.country}, as {author.brand}.
      </PageIntro>

      {services.map(({ id, name, suits, receives }) => (
        <Band key={id} id={id} title={name}>
          <h3>Who it suits</h3>
          <p>{suits}</p>
          <h3>What you receive</h3>
          <ul>
            {receives.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Band>
      ))}

      <SelectedProjects />

      <Band id="process" title="How it works">
        <ol>
          {steps.map(({ name, detail }) => (
            <li key={name}>
              <strong>{name}.</strong> {detail}
            </li>
          ))}
        </ol>
        <p>
          AI tools can make mistakes, so we’ll agree early on what a person should
          check.
        </p>
      </Band>

      <Band id="first-message" title="What to put in your first message">
        <ul>
          <li>What your business or project does</li>
          <li>The problem you want to solve, and how you handle it today</li>
          <li>Who will use it</li>
          <li>Any tools, website or data it has to work with</li>
          <li>Your deadline and budget range, if you have them</li>
        </ul>
        <p>
          A few sentences on each is enough. Please don’t send passwords, customer
          records or other private data in a first message.
        </p>
        {mail ? (
          <a className="button" href={mail}>
            Email me about a project
          </a>
        ) : (
          <Link className="button" href="/contact/">
            Contact me
          </Link>
        )}
        {whatsappHref && (
          <p>
            You can also <a href={whatsappHref}>message me on WhatsApp</a>.
          </p>
        )}
      </Band>
    </>
  );
}
