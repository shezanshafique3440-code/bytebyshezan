import { Band } from "@/components/band";
import { JsonLd } from "@/components/json-ld";
import Link from "@/components/link";
import { PageIntro } from "@/components/page-intro";
import { pageMetadata } from "@/lib/metadata";
import { calculatorPath, demoPath, storeChatbotPath, yourStorePath } from "@/lib/paths";
import { breadcrumbData, faqData, serviceData } from "@/lib/structured-data";
import { hireHref, siteConfig } from "@/site.config";

const title = "A support chatbot for your online store";
const description =
  "A chatbot for small online stores that answers from your own pages, shows its sources and hands over what it can’t answer. See what’s included.";
const price = siteConfig.storeChatbotPrice;

export const metadata = pageMetadata(title, description, storeChatbotPath);

const included = [
  "Up to 50 pages of your content, such as policies, help pages and product pages",
  "Installation on one website",
  "A link to the source under each answer",
  "A fixed reply for unknown questions, with a handover to you",
  "Testing with 20 questions we agree on together",
];

const notIncluded = [
  "AI and hosting bills, which you pay to the providers",
  "Order tracking",
  "Refunds",
  "Rewriting your store’s policies",
];

const steps = [
  { name: "Discuss", detail: "You tell me about your store and the questions customers keep asking." },
  { name: "Quote", detail: "I write down what’s included and the price. Work starts once you agree and pay the first half." },
  { name: "Prepare", detail: "You send your content. I point out anything missing or unclear, and you decide how to fix it." },
  { name: "Build", detail: "I set up the search, the answers, the source links and the handover." },
  { name: "Test", detail: "We run the 20 agreed questions, including some the chatbot should refuse." },
  { name: "Launch", detail: "I install it on your website, and you pay the second half." },
];

const needed = [
  "Your store’s web address",
  "The pages the chatbot may use, up to 50, checked and up to date",
  "Real customer questions with private details removed, so we can agree on 20 to test",
  "Where to send customers the chatbot can’t help, such as an email address",
  "A way to add the chatbot to your website",
  "Your own accounts with the AI and hosting providers",
];

const questions = [
  {
    question: "Can it give wrong answers?",
    answer:
      "Yes. Any AI chatbot can misread a page or miss something. Answering only from your content, showing sources and refusing weak matches make mistakes less likely, but don’t remove them. Keep a person in charge of refunds, complaints and anything involving money.",
  },
  {
    question: "Do I need one?",
    answer:
      "Maybe not. If you get only a few questions a week, a clear FAQ page is cheaper and easier to keep correct. A chatbot starts to make sense when the same questions keep coming and your pages already answer them.",
  },
  {
    question: "What will it cost each month?",
    answer:
      "You pay the AI and hosting providers directly, so it depends on how many questions you get and which services we choose. I’ll estimate it with you before you agree to anything.",
  },
  {
    question: "Will it replace my customer support?",
    answer:
      "No. It handles repeated questions that your pages answer. People still have to deal with orders, refunds, complaints and anything unusual.",
  },
  {
    question: "What happens to my customers’ questions?",
    answer:
      "They pass through the hosting and AI providers so that the chatbot can answer. Before I build it, we’ll agree what is kept and for how long. You’ll also need to mention the chatbot in your store’s privacy policy.",
  },
  {
    question: "What if my policies change?",
    answer:
      "The chatbot’s content has to change too, or it will repeat the old policy. You’ll get instructions for updating it. If you’d rather I did it, ask me to include that in the quote.",
  },
];

export default function StoreChatbotPage() {
  const messageHref = hireHref && `${hireHref}${hireHref.startsWith("/") ? "#first-message" : ""}`;
  return (
    <>
      <JsonLd data={serviceData(title, description, storeChatbotPath, price)} />
      <JsonLd data={faqData(questions)} />
      <JsonLd
        data={breadcrumbData([
          { name: "Home", path: "/" },
          { name: "Online store chatbots", path: storeChatbotPath },
        ])}
      />
      <PageIntro
        title={title}
        actions={
          <>
            {messageHref && (
              <Link className="button" href={messageHref}>
                Write your first message
              </Link>
            )}
            <Link href={demoPath}>Try the chatbot demo</Link>
          </>
        }
      >
        For small online stores that answer the same questions every day. It replies from
        your own pages, shows where each answer came from, and says so when it doesn’t know.
      </PageIntro>

      <Band id="problem" title="The problem">
        <p>
          Customers ask about delivery, returns and sizes, often outside your working hours.
          The answers are usually on your site already, but people don’t find them, so they
          write to you or leave.
        </p>
      </Band>

      <Band id="what-it-does" title="What the chatbot does">
        <p>
          It searches your content for the parts that match a customer’s question and answers
          from those parts only. If nothing matches well enough, it doesn’t guess. The
          customer gets a fixed reply and a way to reach you.
        </p>
        <p>
          <Link href={demoPath}>Ask the demo store a question</Link> to see this happen, or{" "}
          <Link href={yourStorePath}>try the search on your own text</Link>. The{" "}
          <Link href="/projects/marketplace-support-chatbot/">marketplace chatbot case study</Link>{" "}
          explains how I built one for a client.
        </p>
      </Band>

      <section id="scope" className="wrap band" aria-labelledby="scope-title">
        <div className="band-intro">
          <h2 id="scope-title">What you get</h2>
        </div>
        <div className="copy scope">
          <div>
            <h3>Included</h3>
            <ul>
              {included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Not included</h3>
            <ul>
              {notIncluded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Band id="price" title="Price">
        <p className="price">
          {price ? `From ${price}` : "Fixed quote after a short discussion"}
        </p>
        <p>You pay 50% to start and 50% at launch.</p>
        <p>
          <Link href={calculatorPath}>Use the chatbot cost calculator</Link> to check whether
          a chatbot is likely to be worth it for you.
        </p>
      </Band>

      <Band id="steps" title="The steps">
        <ol>
          {steps.map(({ name, detail }) => (
            <li key={name}>
              <strong>{name}.</strong> {detail}
            </li>
          ))}
        </ol>
      </Band>

      <Band id="needed" title="What I need from you">
        <ul>
          {needed.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Band>

      <Band id="questions" title="Common questions">
        <div className="faq">
          {questions.map(({ question, answer }) => (
            <div key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </div>
      </Band>

      {messageHref && (
        <section className="moment on-yellow" aria-labelledby="store-hire-title">
          <div className="wrap moment-hire">
            <h2 id="store-hire-title">Tell me about your store</h2>
            <div>
              <p>
                Send your web address and a few questions customers often ask. If a chatbot
                isn’t the right fix, I’ll say so.
              </p>
              <Link className="button" href={messageHref}>
                Write your first message
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
