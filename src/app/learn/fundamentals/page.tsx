import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Globe,
  Monitor,
  Terminal,
} from "lucide-react";

const foundations = [
  {
    title: "Computer Fundamentals",
    description:
      "Understand computers, operating systems, files, applications, memory, storage, processes, and the command line.",
    href: "/learn/fundamentals/computer",
    icon: Monitor,
    accent: "var(--accent-orange)",
  },
  {
    title: "Internet Fundamentals",
    description:
      "Learn how networks, IP addresses, DNS, URLs, browsers, servers, HTTP, HTTPS, and hosting work.",
    href: "/learn/fundamentals/internet",
    icon: Globe,
    accent: "var(--accent-violet)",
  },
  {
    title: "Web Fundamentals",
    description:
      "Understand websites, web applications, frontend, backend, requests, responses, cookies, caching, and APIs.",
    href: "/learn/fundamentals/web",
    icon: Terminal,
    accent: "var(--accent-mint)",
  },
  {
    title: "Programming Fundamentals",
    description:
      "Learn logic, algorithms, variables, data types, conditions, loops, functions, arrays, objects, and debugging.",
    href: "/learn/fundamentals/programming",
    icon: Brain,
    accent: "var(--accent-gold)",
  },
];

export const metadata = {
  title: "Fundamentals",
  description:
    "Start learning computer, internet, web, and programming fundamentals.",
};

export default function FundamentalsPage() {
  return (
    <main>
      <section className="section-spacing">
        <div className="page-container">
          <div className="max-w-4xl">
            <p
              className="text-sm font-bold uppercase tracking-[0.18em]"
              style={{ color: "var(--accent-orange)" }}
            >
              Start here
            </p>

            <h1
              className="display-lg mt-5 text-balance"
              style={{ color: "var(--text-primary)" }}
            >
              Build the foundation
              <br />
              before you build the web.
            </h1>

            <p
              className="mt-6 max-w-3xl text-base leading-7 sm:text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              You don't need any previous programming experience.
              We'll explain the concepts from the beginning and
              gradually connect them to real web development.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {foundations.map((foundation) => {
              const Icon = foundation.icon;

              return (
                <Link
                  key={foundation.href}
                  href={foundation.href}
                  className="group rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--surface)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl"
                      style={{
                        color: foundation.accent,
                        background: `color-mix(in srgb, ${foundation.accent} 13%, transparent)`,
                      }}
                    >
                      <Icon size={22} />
                    </div>

                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                      style={{ color: foundation.accent }}
                    />
                  </div>

                  <h2
                    className="mt-8 text-xl font-bold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {foundation.title}
                  </h2>

                  <p
                    className="mt-3 leading-7"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {foundation.description}
                  </p>

                  <div
                    className="mt-6 text-sm font-bold"
                    style={{ color: foundation.accent }}
                  >
                    Start learning →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}