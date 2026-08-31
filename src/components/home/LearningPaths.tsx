import Link from "next/link";
import {
  Braces,
  Database,
  Globe2,
  Layers3,
  Server,
  Sparkles,
} from "lucide-react";

const paths = [
  {
    title: "Frontend",
    description:
      "Build beautiful, responsive interfaces from the fundamentals to modern frameworks.",
    href: "/learn/frontend",
    icon: Globe2,
    accent: "var(--accent-orange)",
    topics: "HTML · CSS · JavaScript · React",
  },
  {
    title: "Backend",
    description:
      "Understand servers, APIs, authentication, architecture, and scalable applications.",
    href: "/learn/backend",
    icon: Server,
    accent: "var(--accent-mint)",
    topics: "Node · Express · PHP · Laravel",
  },
  {
    title: "Databases",
    description:
      "Learn how applications store, query, organize, cache, and protect data.",
    href: "/learn/databases",
    icon: Database,
    accent: "var(--accent-gold)",
    topics: "MySQL · PostgreSQL · MongoDB · Redis",
  },
  {
    title: "Full-Stack",
    description:
      "Connect everything together and build complete production-style applications.",
    href: "/learn/fullstack",
    icon: Layers3,
    accent: "var(--accent-violet)",
    topics: "Frontend · Backend · DB · APIs",
  },
  {
    title: "Programming",
    description:
      "Develop the logical thinking and programming fundamentals behind every technology.",
    href: "/learn/programming",
    icon: Braces,
    accent: "var(--accent-coral)",
    topics: "Logic · Algorithms · TypeScript",
  },
  {
    title: "Creative Web",
    description:
      "Explore animation, 3D, WebGL, interaction, and visually immersive websites.",
    href: "/creative",
    icon: Sparkles,
    accent: "var(--accent-lime)",
    topics: "GSAP · Three.js · WebGL · Motion",
  },
];

export default function LearningPaths() {
  return (
    <section
      className="section-spacing"
      style={{ background: "var(--surface-soft)" }}
    >
      <div className="page-container">
        <div className="max-w-2xl">
          <p
            className="text-sm font-bold uppercase tracking-[0.18em]"
            style={{ color: "var(--accent-orange)" }}
          >
            Choose your direction
          </p>

          <h2
            className="display-md mt-4 text-balance"
            style={{ color: "var(--text-primary)" }}
          >
            Learn exactly what you need.
          </h2>

          <p
            className="mt-5 text-base leading-7"
            style={{ color: "var(--text-secondary)" }}
          >
            Follow a structured path or jump directly into the
            technology you want to master.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {paths.map((path) => {
            const Icon = path.icon;

            return (
              <Link
                key={path.title}
                href={path.href}
                className="group rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--surface)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{
                    background: `color-mix(in srgb, ${path.accent} 13%, transparent)`,
                    color: path.accent,
                  }}
                >
                  <Icon size={22} />
                </div>

                <h3
                  className="mt-7 text-xl font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {path.title}
                </h3>

                <p
                  className="mt-3 text-sm leading-6"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {path.description}
                </p>

                <p
                  className="mt-6 text-xs font-semibold"
                  style={{ color: path.accent }}
                >
                  {path.topics}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}