import Link from "@/components/link";
import type { Guide } from "@/lib/guides";

/** Guides are listed in reading order. Unpublished ones are skipped. */
const paths = [
  {
    id: "start-business",
    title: "If you run a business",
    intro: "Find a job worth handing over, then try it on your customer emails.",
    guides: ["pick-your-first-ai-task", "customer-replies-in-your-voice"],
  },
  {
    id: "start-developer",
    title: "If you’re learning to code",
    intro: "Set up your AI key safely, then see how a real chatbot finds its answers.",
    guides: ["keep-your-ai-api-key-out-of-the-browser", "rag-explained-ecommerce-example"],
  },
];

export function StartHere({ guides }: { guides: Guide[] }) {
  const ready = paths
    .map((path) => ({
      ...path,
      guides: path.guides.flatMap(
        (slug) => guides.find((guide) => guide.slug === slug && !guide.draft) ?? [],
      ),
    }))
    .filter((path) => path.guides.length > 0);
  if (ready.length === 0) return null;

  return (
    <section id="start" className="wrap band" aria-labelledby="start-title">
      <div className="band-intro">
        <h2 id="start-title">Start here</h2>
      </div>
      <div className="paths">
        {ready.map((path) => (
          <div key={path.id} id={path.id}>
            <h3>{path.title}</h3>
            <p>{path.intro}</p>
            <ol>
              {path.guides.map(({ slug, title }) => (
                <li key={slug}>
                  <Link href={`/guides/${slug}/`}>{title}</Link>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
