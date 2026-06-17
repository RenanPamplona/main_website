"use client";

import { ThemeToggle } from "@/components/theme-toggle";

const LINKS = [
  { href: "/cv", label: "CV" },
  { href: "/lab", label: "Projetos" },
  { href: "/#contato", label: "Contato" },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
        <a
          href="/"
          className="font-display text-lg tracking-tight text-text hover:text-accent transition-colors"
        >
          Renan&nbsp;Pamplona
        </a>
        <nav className="flex items-center gap-1 sm:gap-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden rounded-full px-3 py-2 text-sm text-text-muted transition-colors hover:bg-surface hover:text-text sm:inline-block"
            >
              {l.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
