import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HomeCTA() {
  return (
    <section className="section-spacing">
      <div className="page-container">
        <div
          className="relative overflow-hidden rounded-[2rem] border p-8 sm:p-12 lg:p-16"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
            style={{
              background:
                "color-mix(in srgb, var(--accent-orange) 20%, transparent)",
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full blur-3xl"
            style={{
              background:
                "color-mix(in srgb, var(--accent-violet) 14%, transparent)",
            }}
          />

          <div className="relative max-w-3xl">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-secondary)",
              }}
            >
              <Sparkles
                size={14}
                style={{ color: "var(--accent-orange)" }}
              />

              Your journey starts here
            </div>

            <h2
              className="display-md mt-6 text-balance"
              style={{ color: "var(--text-primary)" }}
            >
              Stop collecting tutorials.
              <br />
              Start building.
            </h2>

            <p
              className="mt-5 max-w-2xl leading-7"
              style={{ color: "var(--text-secondary)" }}
            >
              Learn concepts, see practical examples, solve
              problems, and turn what you learn into real
              applications.
            </p>

            <Link
              href="/learn"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-1"
              style={{
                background: "var(--accent-orange)",
              }}
            >
              Start your journey
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}