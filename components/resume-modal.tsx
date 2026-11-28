"use client";

import { useRef, useState } from "react";
import { FileText, X } from "lucide-react";
import { PERSON } from "@/lib/data";
import { buttonPrimary, buttonSecondary } from "@/components/ui";

/** Button that opens the resume PDF in a native modal <dialog> (focus trap + Esc come for free). */
export function ResumeButton({ variant = "primary", className }: { variant?: "primary" | "secondary"; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  // The PDF only loads once opened, so it costs nothing on first paint.
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`${variant === "primary" ? buttonPrimary : buttonSecondary} ${className ?? ""}`}
        onClick={() => {
          setLoaded(true);
          ref.current?.showModal();
        }}
      >
        <FileText aria-hidden className="size-4" strokeWidth={1.6} />
        Resume
      </button>

      <dialog
        ref={ref}
        aria-label="Resume"
        // Clicking the backdrop (the dialog element itself, outside its content) closes it.
        onClick={(e) => e.target === ref.current && ref.current.close()}
        className="m-auto h-[90dvh] w-[min(64rem,100%-1.5rem)] overflow-hidden rounded-md bg-surface p-0 text-ink backdrop:bg-night/70 open:flex open:flex-col"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2 sm:px-5">
          <p className="font-mono text-label uppercase text-ink-3">Resume · PDF</p>
          <div className="flex items-center gap-1">
            <a
              href={PERSON.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center px-2 text-sm font-medium underline-offset-4 hover:underline"
            >
              Open in new tab ↗
            </a>
            <button
              type="button"
              aria-label="Close resume"
              onClick={() => ref.current?.close()}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-sm hover:bg-muted"
            >
              <X aria-hidden className="size-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
        {loaded ? (
          <object data={`${PERSON.resume}#view=FitH`} type="application/pdf" className="min-h-0 w-full flex-1">
            <p className="p-6 text-ink-2">
              Your browser can&apos;t show PDFs inline.{" "}
              <a href={PERSON.resume} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">
                Open the resume in a new tab
              </a>
              .
            </p>
          </object>
        ) : null}
      </dialog>
    </>
  );
}
