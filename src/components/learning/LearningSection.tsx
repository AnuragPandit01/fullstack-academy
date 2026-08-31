import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface LearningCategory {
  slug: string;
  title: string;
  description: string;
  level: string;
  accent: string;
  topics: string[];
}

interface LearningSectionProps {
  categories: LearningCategory[];
}

export default function LearningSection({
  categories,
}: LearningSectionProps) {
  if (!categories.length) {
    return null;
  }

  return (
    <section
      id="learning-paths"
      className="section-spacing"
    >
      <div className="page-container">
        <div className="max-w-3xl">
          <p
            className="text-xs font-black uppercase tracking-[0.16em]"
            style={{
              color: "var(--accent-orange)",
            }}
          >
            Learning paths
          </p>

          <h2
            className="display-md mt-3"
            style={{
              color: "var(--text-primary)",
            }}
          >
            Build your skills in the right order.
          </h2>

          <p
            className="mt-4 text-base leading-7"
            style={{
              color: "var(--text-secondary)",
            }}
          >
            Each learning path is designed to take you from fundamentals to
            advanced development through structured lessons, practice, and
            projects.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {categories.map((category) => (
            <article
              key={category.slug}
              className="group rounded-3xl border p-6 transition-transform hover:-translate-y-1 sm:p-7"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface)",
              }}
            >
              <div className="flex items-start justify-between gap-5">
                <div className="min-w-0">
                  <span
                    className="inline-flex rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-[0.12em]"
                    style={{
                      color: category.accent,
                      background:
                        `color-mix(in srgb, ${category.accent} 12%, transparent)`,
                    }}
                  >
                    {category.level}
                  </span>

                  <h3
                    className="mt-4 text-2xl font-bold"
                    style={{
                      color: "var(--text-primary)",
                    }}
                  >
                    {category.title}
                  </h3>

                  <p
                    className="mt-3 text-sm leading-6"
                    style={{
                      color: "var(--text-secondary)",
                    }}
                  >
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p
                  className="text-xs font-black uppercase tracking-[0.14em]"
                  style={{
                    color: "var(--text-muted)",
                  }}
                >
                  Topics
                </p>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {category.topics.slice(0, 6).map((topic) => (
                    <div
                      key={topic}
                      className="flex items-start gap-2 rounded-xl p-2.5"
                      style={{
                        background: "var(--surface-soft)",
                      }}
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0"
                        style={{
                          color: category.accent,
                        }}
                      />

                      <span
                        className="text-xs font-medium leading-5"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      >
                        {topic}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="mt-6 border-t pt-5"
                style={{
                  borderColor: "var(--border)",
                }}
              >
                <Link
                  href={`/learn/${category.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-bold transition-transform group-hover:translate-x-1"
                  style={{
                    color: category.accent,
                  }}
                >
                  Explore {category.title}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}