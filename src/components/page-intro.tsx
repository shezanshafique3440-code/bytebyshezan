import type { ReactNode } from "react";

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="wrap page-intro">
      <h1>{title}</h1>
      <p className="article-lead">{children}</p>
    </header>
  );
}
