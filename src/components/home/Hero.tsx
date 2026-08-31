"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight, Code2, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from(".hero-eyebrow", {
          opacity: 0,
          y: 20,
          duration: 0.6,
        })
        .from(
          ".hero-title-line",
          {
            opacity: 0,
            y: 50,
            duration: 0.8,
            stagger: 0.12,
          },
          "-=0.3",
        )
        .from(
          ".hero-description",
          {
            opacity: 0,
            y: 25,
            duration: 0.6,
          },
          "-=0.35",
        )
        .from(
          ".hero-actions",
          {
            opacity: 0,
            y: 20,
            duration: 0.5,
          },
          "-=0.3",
        )
        .from(
          ".hero-visual",
          {
            opacity: 0,
            scale: 0.92,
            y: 30,
            duration: 0.9,
          },
          "-=0.45",
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative isolate overflow-hidden"
      style={{
        background: "var(--background)",
      }}
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full blur-3xl"
        style={{
          background: "color-mix(in srgb, var(--accent-orange) 18%, transparent)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full blur-3xl"
        style={{
          background: "color-mix(in srgb, var(--accent-violet) 12%, transparent)",
        }}
      />

      <div className="page-container relative">
        <div className="grid min-h-[calc(100svh-5rem)] items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-24">
          {/* Content */}
          <div>
            <div
              className="hero-eyebrow mb-7 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface)",
                color: "var(--text-secondary)",
              }}
            >
              <Sparkles
                size={14}
                style={{ color: "var(--accent-orange)" }}
              />

              Learn the modern web
            </div>

            <h1
              className="display-xl max-w-5xl text-balance"
              style={{
                color: "var(--text-primary)",
              }}
            >
              <span className="hero-title-line block">
                Learn.
              </span>

              <span
                className="hero-title-line block"
                style={{ color: "var(--accent-orange)" }}
              >
                Build.
              </span>

              <span className="hero-title-line block">
                Master the web.
              </span>
            </h1>

            <p
              className="hero-description mt-8 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8"
              style={{
                color: "var(--text-secondary)",
              }}
            >
              One practical place to go from your first HTML tag
              to production-ready full-stack applications — with
              clear lessons, real examples, practice, projects,
              and modern web technologies.
            </p>

            <div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/learn"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-transform duration-200 hover:-translate-y-1"
                style={{
                  background: "var(--accent-orange)",
                  boxShadow: "var(--shadow-md)",
                }}
              >
                Start Learning
                <ArrowRight size={17} />
              </Link>

              <a
                href="#learning-path"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-bold transition-transform duration-200 hover:-translate-y-1"
                style={{
                  borderColor: "var(--border-strong)",
                  background: "var(--surface)",
                  color: "var(--text-primary)",
                }}
              >
                Explore the Path
                <ArrowDown size={16} />
              </a>
            </div>

            <div
              className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              <span>✓ Beginner friendly</span>
              <span>✓ Practical examples</span>
              <span>✓ Advanced topics</span>
            </div>
          </div>

          {/* Visual */}
          <div className="hero-visual relative mx-auto w-full max-w-xl">
            <div
              className="relative overflow-hidden rounded-[2rem] border p-3"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface)",
                boxShadow: "var(--shadow-lg)",
              }}
            >
              <div
                className="rounded-[1.5rem] border p-5 sm:p-7"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--surface-soft)",
                }}
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ background: "var(--accent-coral)" }}
                    />
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ background: "var(--accent-gold)" }}
                    />
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ background: "var(--accent-mint)" }}
                    />
                  </div>

                  <Code2
                    size={18}
                    style={{ color: "var(--text-muted)" }}
                  />
                </div>

                <div className="space-y-3 font-mono text-xs leading-6 sm:text-sm">
                  <div>
                    <span style={{ color: "var(--accent-violet)" }}>
                      const
                    </span>{" "}
                    <span style={{ color: "var(--text-primary)" }}>
                      developer
                    </span>{" "}
                    =
                  </div>

                  <div className="pl-5">
                    <span style={{ color: "var(--accent-orange)" }}>
                      {"{"}
                    </span>
                  </div>

                  <div className="pl-10">
                    <span style={{ color: "var(--accent-coral)" }}>
                      learn
                    </span>
                    :{" "}
                    <span style={{ color: "var(--accent-mint)" }}>
                      "everything"
                    </span>
                    ,
                  </div>

                  <div className="pl-10">
                    <span style={{ color: "var(--accent-coral)" }}>
                      practice
                    </span>
                    :{" "}
                    <span style={{ color: "var(--accent-gold)" }}>
                      true
                    </span>
                    ,
                  </div>

                  <div className="pl-10">
                    <span style={{ color: "var(--accent-coral)" }}>
                      build
                    </span>
                    :{" "}
                    <span style={{ color: "var(--accent-gold)" }}>
                      true
                    </span>
                    ,
                  </div>

                  <div className="pl-10">
                    <span style={{ color: "var(--accent-coral)" }}>
                      imagination
                    </span>
                    :{" "}
                    <span style={{ color: "var(--accent-violet)" }}>
                      Infinity
                    </span>
                  </div>

                  <div className="pl-5">
                    <span style={{ color: "var(--accent-orange)" }}>
                      {"}"}
                    </span>
                    ;
                  </div>

                  <div className="pt-4">
                    <span style={{ color: "var(--accent-violet)" }}>
                      developer
                    </span>
                    .
                    <span style={{ color: "var(--accent-orange)" }}>
                      build
                    </span>
                    ();
                  </div>
                </div>

                <div
                  className="mt-8 rounded-2xl border p-4"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--surface)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p
                        className="text-xs font-semibold"
                        style={{ color: "var(--text-muted)" }}
                      >
                        YOUR JOURNEY
                      </p>

                      <p
                        className="mt-1 text-sm font-bold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        Beginner → Full-Stack
                      </p>
                    </div>

                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-full"
                      style={{
                        background: "var(--accent-orange)",
                        color: "#fff",
                      }}
                    >
                      <ArrowRight size={17} />
                    </div>
                  </div>

                  <div
                    className="mt-4 h-2 overflow-hidden rounded-full"
                    style={{
                      background: "var(--surface-muted)",
                    }}
                  >
                    <div
                      className="h-full w-[42%] rounded-full"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--accent-orange), var(--accent-gold), var(--accent-mint))",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div
              className="absolute -bottom-5 -left-4 hidden rounded-2xl border px-4 py-3 shadow-lg sm:block"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface)",
              }}
            >
              <p
                className="text-xs font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                Learn by doing
              </p>

              <p
                className="mt-1 text-[11px]"
                style={{ color: "var(--text-muted)" }}
              >
                Read · Practice · Build
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}