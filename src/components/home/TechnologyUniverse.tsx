import Link from "next/link";

const technologies = [
  ["HTML", "/learn/html", "var(--accent-orange)"],
  ["CSS", "/learn/css", "var(--accent-coral)"],
  ["JavaScript", "/learn/javascript", "var(--accent-gold)"],
  ["TypeScript", "/learn/typescript", "var(--accent-violet)"],
  ["React", "/learn/react", "var(--accent-mint)"],
  ["Angular", "/learn/angular", "var(--accent-coral)"],
  ["Vue", "/learn/vue", "var(--accent-mint)"],
  ["Tailwind", "/learn/tailwind", "var(--accent-violet)"],
  ["Bootstrap", "/learn/bootstrap", "var(--accent-orange)"],
  ["Node.js", "/learn/nodejs", "var(--accent-lime)"],
  ["Express", "/learn/express", "var(--accent-mint)"],
  ["Next.js", "/learn/nextjs", "var(--accent-violet)"],
  ["Nest.js", "/learn/nestjs", "var(--accent-coral)"],
  ["PHP", "/learn/php", "var(--accent-violet)"],
  ["Laravel", "/learn/laravel", "var(--accent-orange)"],
  ["MySQL", "/learn/mysql", "var(--accent-gold)"],
  ["PostgreSQL", "/learn/postgresql", "var(--accent-mint)"],
  ["MongoDB", "/learn/mongodb", "var(--accent-lime)"],
  ["Redis", "/learn/redis", "var(--accent-coral)"],
  ["GSAP", "/learn/gsap", "var(--accent-orange)"],
  ["Three.js", "/learn/threejs", "var(--accent-violet)"],
];

export default function TechnologyUniverse() {
  return (
    <section className="section-spacing">
      <div className="page-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p
              className="text-sm font-bold uppercase tracking-[0.18em]"
              style={{ color: "var(--accent-violet)" }}
            >
              Technology universe
            </p>

            <h2
              className="display-md mt-4 text-balance"
              style={{ color: "var(--text-primary)" }}
            >
              Everything from fundamentals to modern stacks.
            </h2>
          </div>

          <Link
            href="/learn"
            className="text-sm font-bold"
            style={{ color: "var(--accent-orange)" }}
          >
            View all technologies →
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          {technologies.map(([name, href, accent]) => (
            <Link
              key={name}
              href={href}
              className="group rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface)",
                color: "var(--text-primary)",
              }}
            >
              <span
                className="mr-2 inline-block h-2 w-2 rounded-full"
                style={{
                  background: accent,
                }}
              />

              {name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}