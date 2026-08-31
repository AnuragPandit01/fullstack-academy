const stages = [
  {
    number: "01",
    title: "Fundamentals",
    description:
      "Learn how the web works and build strong programming foundations.",
    topics: "HTML · CSS · JavaScript · Git",
    accent: "var(--accent-orange)",
  },
  {
    number: "02",
    title: "Frontend",
    description:
      "Create responsive, accessible, interactive interfaces.",
    topics: "React · Angular · Vue · Tailwind",
    accent: "var(--accent-violet)",
  },
  {
    number: "03",
    title: "Backend",
    description:
      "Build servers, APIs, authentication systems, and business logic.",
    topics: "Node · Express · PHP · Laravel",
    accent: "var(--accent-mint)",
  },
  {
    number: "04",
    title: "Data",
    description:
      "Design databases and understand how applications work with data.",
    topics: "MySQL · PostgreSQL · MongoDB · Redis",
    accent: "var(--accent-gold)",
  },
  {
    number: "05",
    title: "Full-Stack",
    description:
      "Connect frontend, backend, databases, APIs, and deployment.",
    topics: "Architecture · APIs · Security · Deployment",
    accent: "var(--accent-coral)",
  },
  {
    number: "06",
    title: "Advanced",
    description:
      "Move beyond CRUD and learn performance, scale, testing, and architecture.",
    topics: "DevOps · Performance · Security · Architecture",
    accent: "var(--accent-lime)",
  },
];

export default function LearningJourney() {
  return (
    <section
      id="learning-path"
      className="section-spacing"
      style={{ background: "var(--surface-soft)" }}
    >
      <div className="page-container">
        <div className="max-w-2xl">
          <p
            className="text-sm font-bold uppercase tracking-[0.18em]"
            style={{ color: "var(--accent-orange)" }}
          >
            Your journey
          </p>

          <h2
            className="display-md mt-4 text-balance"
            style={{ color: "var(--text-primary)" }}
          >
            One path. No confusion.
          </h2>

          <p
            className="mt-5 leading-7"
            style={{ color: "var(--text-secondary)" }}
          >
            You don't need to know where to start. The curriculum
            gradually takes you from the basics to advanced
            full-stack development.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {stages.map((stage) => (
            <div
              key={stage.number}
              className="group rounded-3xl border p-6 sm:p-7"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface)",
              }}
            >
              <div className="flex gap-5">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-black"
                  style={{
                    background: `color-mix(in srgb, ${stage.accent} 14%, transparent)`,
                    color: stage.accent,
                  }}
                >
                  {stage.number}
                </div>

                <div className="min-w-0">
                  <h3
                    className="text-xl font-bold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {stage.title}
                  </h3>

                  <p
                    className="mt-2 text-sm leading-6"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {stage.description}
                  </p>

                  <p
                    className="mt-4 text-xs font-bold"
                    style={{ color: stage.accent }}
                  >
                    {stage.topics}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}