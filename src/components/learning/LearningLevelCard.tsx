import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Rocket,
  Sparkles,
} from "lucide-react";

const levels = [
  {
    title: "I'm completely new",
    description:
      "I've never coded before. Start with computers, the internet, programming, and how websites work.",
    href: "/learn/fundamentals",
    icon: BookOpen,
    accent: "var(--accent-orange)",
    label: "Start from zero",
  },
  {
    title: "I know the basics",
    description:
      "I understand basic web development and want to learn specific technologies or move toward full-stack.",
    href: "/learn",
    icon: Sparkles,
    accent: "var(--accent-violet)",
    label: "Explore technologies",
  },
  {
    title: "I'm experienced",
    description:
      "I want advanced architecture, performance, security, DevOps, system design, and modern web topics.",
    href: "/learn/architecture",
    icon: Rocket,
    accent: "var(--accent-mint)",
    label: "Go advanced",
  },
];

export default function LearningLevelCard() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {levels.map((level) => {
        const Icon = level.icon;

        return (
          <Link
            key={level.title}
            href={level.href}
            className="group rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{
                  color: level.accent,
                  background: `color-mix(in srgb, ${level.accent} 13%, transparent)`,
                }}
              >
                <Icon size={22} />
              </div>

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
                style={{ color: level.accent }}
              />
            </div>

            <p
              className="mt-7 text-xs font-bold uppercase tracking-[0.14em]"
              style={{ color: level.accent }}
            >
              {level.label}
            </p>

            <h2
              className="mt-2 text-xl font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              {level.title}
            </h2>

            <p
              className="mt-3 text-sm leading-6"
              style={{ color: "var(--text-secondary)" }}
            >
              {level.description}
            </p>
          </Link>
        );
      })}
    </div>
  );
}