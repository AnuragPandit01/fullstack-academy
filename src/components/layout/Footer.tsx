import Link from "next/link";

const sections = [
  {
    title: "Learn",
    links: [
      ["HTML", "/learn/html"],
      ["CSS", "/learn/css"],
      ["JavaScript", "/learn/javascript"],
      ["React", "/learn/react"],
      ["Node.js", "/learn/nodejs"],
    ],
  },
  {
    title: "Practice",
    links: [
      ["Exercises", "/practice"],
      ["Challenges", "/challenges"],
      ["Playground", "/playground"],
      ["Projects", "/projects"],
    ],
  },
  {
    title: "Explore",
    links: [
      ["Roadmaps", "/roadmaps"],
      ["Documentation", "/docs"],
      ["Cheatsheets", "/cheatsheets"],
      ["Interview", "/interview"],
    ],
  },
  {
    title: "Platform",
    links: [
      ["Fundamentals", "/fundamentals"],
      ["Security", "/security"],
      ["DevOps", "/devops"],
      ["Creative Web", "/creative"],
    ],
  },
];

export default function Footer() {
  return (
    <footer
      className="border-t"
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
      }}
    >
      <div className="page-container py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_2fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2"
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl font-black text-white"
                style={{
                  background: "var(--accent-orange)",
                }}
              >
                &lt;/&gt;
              </span>

              <span
                className="text-lg font-extrabold"
                style={{ color: "var(--text-primary)" }}
              >
                FullStack
                <span style={{ color: "var(--accent-orange)" }}>
                  Academy
                </span>
              </span>
            </Link>

            <p
              className="mt-5 max-w-md text-sm leading-7"
              style={{ color: "var(--text-secondary)" }}
            >
              A practical place to learn modern web development
              from the fundamentals to advanced full-stack
              engineering.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {sections.map((section) => (
              <div key={section.title}>
                <h3
                  className="text-sm font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {section.title}
                </h3>

                <ul className="mt-4 space-y-3">
                  {section.links.map(([label, href]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="text-sm transition-colors"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-12 flex flex-col gap-3 border-t pt-6 text-sm sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--border)" }}
        >
          <p style={{ color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} FullStack Academy
          </p>

          <p style={{ color: "var(--text-muted)" }}>
            Learn · Practice · Build
          </p>
        </div>
      </div>
    </footer>
  );
}