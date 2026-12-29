import Link from "@/components/link";
import { Band } from "@/components/band";
import { PageIntro } from "@/components/page-intro";
import { ProjectMessage } from "@/components/project-message";
import { SelectedProjects } from "@/components/selected-projects";
import { pageMetadata } from "@/lib/metadata";
import { calculatorPath, demoPath, storeChatbotPath, yourStorePath } from "@/lib/paths";
import { services } from "@/lib/services";
import { mailHref, siteConfig, whatsappHref } from "@/site.config";

const { author } = siteConfig;

export const metadata = pageMetadata(
  "Hire me",
  `Hire ${author.name} for AI chatbots, AI automation and full stack web apps. See what you receive and how a project works.`,
  "/hire/",
);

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
      <PageIntro
        title="Hire me to build it"
        actions={
          <>
            <a className="button" href="#first-message">
              Write your first message
            </a>
            <Link href="/projects/">See projects</Link>
          </>
        }
      >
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
          {id === "chatbots" && (
            <p>
              Run an online store? <Link href={storeChatbotPath}>See what’s included</Link>.{" "}
              <Link href={demoPath}>Try a demo store</Link> or{" "}
              <Link href={yourStorePath}>test it with your own text</Link>. Not sure it’s worth it?{" "}
              <Link href={calculatorPath}>Use the chatbot cost calculator</Link>.
            </p>
          )}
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

      <Band id="first-message" title="Write your first message">
        <p>
          Fill in what you can and this will write the message for you. A sentence or
          two for each is enough.
        </p>
        <ProjectMessage
          services={services.map(({ name }) => name)}
          to={author.name.split(" ")[0]}
          email={siteConfig.email}
          whatsappHref={whatsappHref}
        />
        {mail && (
          <p>
            Prefer to write it yourself? <a href={mail}>Send me an email</a>.
          </p>
        )}
      </Band>
    </>
  );
}
