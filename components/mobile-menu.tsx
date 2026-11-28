"use client";

import { useRef } from "react";
import { Menu } from "lucide-react";
import { NAV, linkClass } from "@/lib/nav";

/** <details> menu that closes itself after a link is tapped. */
export function MobileMenu() {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={ref} className="relative md:hidden">
      <summary
        aria-label="Menu"
        className="inline-flex size-11 cursor-pointer list-none items-center justify-center rounded-sm border border-line-strong [&::-webkit-details-marker]:hidden"
      >
        <Menu aria-hidden className="size-5" strokeWidth={1.6} />
      </summary>
      <nav
        aria-label="Sections"
        onClick={() => ref.current?.removeAttribute("open")}
        className="absolute top-12 right-0 w-48 rounded-md border border-line bg-surface p-2 shadow-sm"
      >
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className={`${linkClass} w-full px-3 hover:bg-muted`}>
            {n.label}
          </a>
        ))}
      </nav>
    </details>
  );
}
