import Link from "@/components/link";
import { hireHref } from "@/site.config";

/** The yellow section that ends each demo. */
export function DemoHire({ title }: { title: string }) {
  if (!hireHref) return null;
  return (
    <section className="moment on-yellow" aria-labelledby="demo-hire-title">
      <div className="wrap moment-hire">
        <h2 id="demo-hire-title">{title}</h2>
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
  );
}
