import type { ReactNode } from "react";

/** A ruled section with its heading in the left column. */
export function Band({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="wrap band" aria-labelledby={`${id}-title`}>
      <div className="band-intro">
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
      <div className="copy">{children}</div>
    </section>
  );
}
