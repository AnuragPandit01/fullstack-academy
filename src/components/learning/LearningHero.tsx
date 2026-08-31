import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Layers3 } from "lucide-react";

export default function LearningHero() {
  return (
    <section className="section-spacing">
      <div className="page-container">
        <div
          className="relative overflow-hidden rounded-[2rem] border px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
          }}
        >
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full blur-3xl"
            style={{
              background:
                "color-mix(in srgb, var(--accent-orange) 12%, transparent)",
            }}
          />

          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full blur-3xl"
            style={{
              background:
                "color-mix(in srgb, var(--accent-violet) 10%, transparent)",
            }}
          />

          <div className="relative max-w-4xl">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em]"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface-soft)",
                color: "var(--text-secondary)",
              }}
            >
              <BookOpen size={14} />
              FullStack Academy Learning
            </span>

            <h1
              className="display-lg mt-6 max-w-4xl"
              style={{
                color: "var(--text-primary)",
              }}
            >
              Learn Full-Stack Development
              <span
                className="block"
                style={{
                  color: "var(--accent-orange)",
                }}
              >
                from Zero to Advanced.
              </span>
            </h1>

            <p
              className="mt-6 max-w-2xl text-base leading-8 sm:text-lg"
              style={{
                color: "var(--text-secondary)",
              }}
            >
              Follow structured learning paths that take you from absolute
              fundamentals to advanced concepts, practical development, and
              real-world projects.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#learning-paths"
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                style={{
                  background: "var(--accent-orange)",
                }}
              >
                Explore learning paths
                <ArrowRight size={17} />
              </Link>

              <Link
                href="#learning-paths"
                className="inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--surface-soft)",
                  color: "var(--text-primary)",
                }}
              >
                View courses
              </Link>
            </div>
          </div>

          <div className="relative mt-12 grid gap-3 sm:grid-cols-3">
            <div
              className="rounded-2xl border p-5"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface-soft)",
              }}
            >
              <Code2
                size={20}
                style={{
                  color: "var(--accent-orange)",
                }}
              />

              <p
                className="mt-4 text-sm font-bold"
                style={{
                  color: "var(--text-primary)",
                }}
              >
                Learn by building
              </p>

              <p
                className="mt-1 text-sm leading-6"
                style={{
                  color: "var(--text-secondary)",
                }}
              >
                Practice concepts through real examples and projects.
              </p>
            </div>

            <div
              className="rounded-2xl border p-5"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface-soft)",
              }}
            >
              <Layers3
                size={20}
                style={{
                  color: "var(--accent-violet)",
                }}
              />

              <p
                className="mt-4 text-sm font-bold"
                style={{
                  color: "var(--text-primary)",
                }}
              >
                Structured paths
              </p>

              <p
                className="mt-1 text-sm leading-6"
                style={{
                  color: "var(--text-secondary)",
                }}
              >
                Progress through concepts in the right order.
              </p>
            </div>

            <div
              className="rounded-2xl border p-5"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface-soft)",
              }}
            >
              <BookOpen
                size={20}
                style={{
                  color: "var(--accent-mint)",
                }}
              />

              <p
                className="mt-4 text-sm font-bold"
                style={{
                  color: "var(--text-primary)",
                }}
              >
                Zero to advanced
              </p>

              <p
                className="mt-1 text-sm leading-6"
                style={{
                  color: "var(--text-secondary)",
                }}
              >
                Start with the basics and grow toward professional skills.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}