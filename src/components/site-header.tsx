"use client";

import Link from "@/components/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { hireHref, siteConfig } from "@/site.config";
import { ThemeToggle } from "./theme-toggle";
import { Wordmark } from "./wordmark";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  /** Exact page, or another page in the same section, such as one guide under Guides. */
  function getCurrent(href: string) {
    if (pathname === href) return "page" as const;
    return pathname.startsWith(`/${href.split("/")[1]}/`) || undefined;
  }

  return (
    <header className="site-header">
      <div className="wrap site-header-bar">
        <Link href="/" className="wordmark" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <nav id="site-nav" aria-label="Main" className="site-nav" data-open={open}>
          <ul>
            {hireHref && (
              <li className="site-nav-hire">
                <Link href={hireHref} onClick={() => setOpen(false)}>
                  <span className="highlight">Hire me</span>
                </Link>
              </li>
            )}
            {siteConfig.nav.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={getCurrent(href)}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {hireHref && (
          <Link
            href={hireHref}
            className="button header-hire"
            aria-current={pathname === hireHref ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            Hire me
          </Link>
        )}
        <ThemeToggle />
        <button
          ref={menuButton}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
