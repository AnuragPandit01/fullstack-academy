import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { LearningCategory } from "@/lib/learning-data";

interface Props {
  category: LearningCategory;
}

export default function LearningCategoryCard({
  category,
}: Props) {
  return (
    <Link
      href={`/learn/${category.slug}`}
      className="group rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1"
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
          style={{
            color: category.accent,
            background: `color-mix(in srgb, ${category.accent} 12%, transparent)`,
          }}
        >
          {category.level}
        </span>

        <ArrowUpRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          style={{ color: category.accent }}
        />
      </div>

      <h3
        className="mt-7 text-xl font-bold"
        style={{ color: "var(--text-primary)" }}
      >
        {category.title}
      </h3>

      <p
        className="mt-3 text-sm leading-6"
        style={{ color: "var(--text-secondary)" }}
      >
        {category.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {category.topics.slice(0, 4).map((topic) => (
          <span
            key={topic}
            className="rounded-full border px-2.5 py-1 text-[11px]"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-muted)",
            }}
          >
            {topic}
          </span>
        ))}
      </div>
    </Link>
  );
}