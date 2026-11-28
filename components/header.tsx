import { PERSON } from "@/lib/data";
import { NAV, linkClass } from "@/lib/nav";
import { MobileMenu } from "@/components/mobile-menu";
import { ResumeButton } from "@/components/resume-modal";


export function Header() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-site items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="inline-flex min-h-11 items-center font-display text-lg font-semibold tracking-[-0.03em]">
            {PERSON.name}
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-6 md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className={linkClass}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ResumeButton />
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  );
}
