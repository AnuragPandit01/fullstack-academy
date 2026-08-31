"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeProvider";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const options = [
    {
      value: "light" as const,
      label: "Light",
      icon: Sun,
    },
    {
      value: "system" as const,
      label: "System",
      icon: Monitor,
    },
    {
      value: "dark" as const,
      label: "Dark",
      icon: Moon,
    },
  ];

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border p-1"
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
      }}
      aria-label="Theme selection"
    >
      {options.map((option) => {
        const Icon = option.icon;
        const active = theme === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setTheme(option.value)}
            aria-label={`Use ${option.label} theme`}
            aria-pressed={active}
            className="flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200"
            style={{
              background: active
                ? "var(--foreground)"
                : "transparent",
              color: active
                ? "var(--background)"
                : "var(--text-secondary)",
            }}
          >
            <Icon size={16} strokeWidth={2} />
          </button>
        );
      })}
    </div>
  );
}