"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

/** Small-screen menu: a button that opens the page links under the header. Closes on a link tap, Escape or a tap outside. */
export function MobileMenu({ items }: { items: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={root} className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="btn btn-ghost min-h-11 gap-1.5 px-3 text-[0.9375rem]"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
        </svg>
        Menu
      </button>
      <nav id={id} aria-label="Main" hidden={!open} className="absolute inset-x-0 top-full border-b border-rule bg-lime shadow-[0_8px_16px_-8px_rgba(22,56,40,0.25)]">
        <ul className="wrap grid py-2">
          {items.map((n) => (
            <li key={n.href} className="border-b border-rule last:border-b-0">
              <Link href={n.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center font-display text-xl font-semibold text-ink hover:text-green">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
