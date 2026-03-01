"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle({ className = "" }: { className?: string }) {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);
    if (!mounted) return null;

    const isDark = theme === "dark";

    return (
        <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className={`relative w-12 h-6 rounded-full border transition-all duration-300 flex items-center
        ${isDark
                    ? "bg-orange-500/20 border-orange-500/40"
                    : "bg-orange-100 border-orange-300"
                } ${className}`}
            aria-label="Toggle theme"
        >
            <span
                className={`absolute w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 shadow-md
          ${isDark
                        ? "left-[calc(100%-1.4rem)] bg-orange-500"
                        : "left-0.5 bg-orange-400"
                    }`}
            >
                {isDark ? (
                    <Moon size={11} className="text-white" />
                ) : (
                    <Sun size={11} className="text-white" />
                )}
            </span>
        </button>
    );
}
