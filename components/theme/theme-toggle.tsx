"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      // Theme is applied before paint via inline script; label can differ on hydrate.
      suppressHydrationWarning
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-navy transition-[background-color,border-color,color,scale] duration-150 hover:border-teal/40 hover:bg-surface motion-safe:active:scale-95",
        className,
      )}
    >
      <span className="relative inline-flex h-[18px] w-[18px]">
        <Sun
          className={cn(
            "absolute inset-0 h-[18px] w-[18px] text-teal transition-opacity duration-150",
            isDark ? "opacity-100" : "opacity-0",
          )}
          aria-hidden="true"
        />
        <Moon
          className={cn(
            "absolute inset-0 h-[18px] w-[18px] transition-opacity duration-150",
            isDark ? "opacity-0" : "opacity-100",
          )}
          aria-hidden="true"
        />
      </span>
    </button>
  );
}
