import { cn } from "@/lib/utils";

type Tone = "paper" | "surface" | "night";
const tones: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  surface: "bg-surface text-ink",
  night: "bg-night text-snow",
};

export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-site px-5 sm:px-8", className)} {...props} />;
}

/** Mono section label: a small signal square, optional index, label. */
export function Eyebrow({ index, children, night }: { index?: string; children: React.ReactNode; night?: boolean }) {
  return (
    <p className={cn("flex items-center gap-2.5 font-mono text-label uppercase", night ? "text-snow-2" : "text-ink-3")}>
      <span aria-hidden className="size-1.5 bg-signal" />
      {index ? <span className={night ? "text-snow" : "text-ink"}>{index}</span> : null}
      {index ? <span aria-hidden>/</span> : null}
      <span>{children}</span>
    </p>
  );
}

export function Section({
  id,
  tone = "paper",
  index,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  tone?: Tone;
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  const night = tone === "night";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-20 sm:py-28", tones[tone])}>
      <Container>
        <div className="reveal mb-12 grid gap-6 sm:mb-16 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow index={index} night={night}>
              {eyebrow}
            </Eyebrow>
            <h2 id={`${id}-title`} className="mt-5 text-h2">
              {title}
            </h2>
          </div>
          {intro ? <p className={cn("text-lead lg:col-span-5", night ? "text-snow-2" : "text-ink-2")}>{intro}</p> : null}
        </div>
        {children}
      </Container>
    </section>
  );
}

export function Tag({ children, night }: { children: React.ReactNode; night?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-xs border px-2 py-0.5 font-mono text-[0.7rem] leading-5",
        night ? "border-night-line-strong text-snow-2" : "border-line text-ink-2",
      )}
    >
      {children}
    </span>
  );
}

const buttonBase =
  "group inline-flex h-11 items-center justify-center gap-2 rounded-sm px-4 text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color] duration-200 ease-out-quart cursor-pointer";
export const buttonPrimary = cn(buttonBase, "bg-ink text-white hover:bg-[#2a2c31]");
export const buttonSecondary = cn(buttonBase, "border border-line-strong text-ink hover:border-ink hover:bg-surface");
export const buttonSecondaryNight = cn(buttonBase, "border border-night-line-strong text-snow hover:border-snow-2 hover:bg-night-2");

/** Inline text link; external links open in a new tab. */
export function TextLink({ href, children, night }: { href: string; children: React.ReactNode; night?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline",
        night ? "text-snow" : "text-ink",
      )}
    >
      {children}
      <span aria-hidden>↗</span>
    </a>
  );
}
