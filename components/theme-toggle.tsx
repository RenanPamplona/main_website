"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, mounted, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Alternar tema"
      title="Alternar tema"
      className="h-10 w-10 rounded-full bg-surface border border-border text-text hover:bg-surface-2 transition-colors flex items-center justify-center"
    >
      {mounted ? (
        theme === "dark" ? (
          <Moon size={16} strokeWidth={1.75} />
        ) : (
          <Sun size={16} strokeWidth={1.75} />
        )
      ) : null}
    </button>
  );
}
