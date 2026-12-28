import type { ComponentProps } from "react";

/**
 * Use this for links within the site, in place of next/link.
 *
 * next/link fetches data files with "$" in their names for guides and topics.
 * Cloudflare redirects those names, which can leave a click doing nothing. Every
 * page is already a complete HTML file, so an ordinary link is enough.
 */
export default function Link(props: ComponentProps<"a">) {
  return <a {...props} />;
}
