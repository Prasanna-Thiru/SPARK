"use client";

import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to white theme" : "Switch to dark theme"}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#101010]/10 bg-[#F7F7F7] text-[#101010] transition-all duration-200 hover:border-[#F04419]/40 hover:bg-[#F04419]/10 hover:text-[#F04419] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04419] dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:border-[#F04419]/50 dark:hover:bg-[#F04419]/15 dark:hover:text-[#FF7A59] ${className}`}
    >
      {isDark ? (
        <FiSun aria-hidden="true" className="h-[18px] w-[18px]" />
      ) : (
        <FiMoon aria-hidden="true" className="h-[18px] w-[18px]" />
      )}
    </button>
  );
}
