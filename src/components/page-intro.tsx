import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
  /** Sits beside the title on wide screens and below it on narrow ones. */
  media?: ReactNode;
};

export function PageIntro({ title, children, media }: Props) {
  return (
    <header className="wrap page-intro">
      <div>
        <h1>{title}</h1>
        <p className="article-lead">{children}</p>
      </div>
      {media}
    </header>
  );
}
