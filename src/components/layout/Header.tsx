"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BookOpen,
  ChevronDown,
  Code2,
  Compass,
  Menu,
  Search,
  X,
} from "lucide-react";

import ThemeToggle from "@/components/ui/ThemeToggle";

const navigation = [
  {
    label: "Learn",
    items: [
      { label: "All Technologies", href: "/learn", icon: BookOpen },
      { label: "Frontend", href: "/learn/frontend", icon: Code2 },
      { label: "Backend", href: "/learn/backend", icon: Code2 },
      { label: "Databases", href: "/learn/databases", icon: Code2 },
      { label: "APIs", href: "/learn/api", icon: Code2 },
      { label: "Creative Web", href: "/creative", icon: Compass },
    ],
  },
  {
    label: "Practice",
    items: [
      { label: "Exercises", href: "/practice", icon: Code2 },
      { label: "Challenges", href: "/challenges", icon: Code2 },
      { label: "Playground", href: "/playground", icon: Code2 },
    ],
  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl"
      style={{
        background: "color-mix(in srgb, var(--background) 88%, transparent)",
        borderColor: "var(--border)",
      }}
    >
      <div className="page-container">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2"
            onClick={() => setMobileOpen(false)}
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl font-black text-white transition-transform duration-200 group-hover:-rotate-3"
              style={{
                background: "var(--accent-orange)",
              }}
            >
              &lt;/&gt;
            </span>

            <span
              className="hidden text-lg font-extrabold tracking-tight sm:block"
              style={{ color: "var(--text-primary)" }}
            >
              FullStack
              <span style={{ color: "var(--accent-orange)" }}>
                Academy
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navigation.map((menu) => (
              <div key={menu.label} className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu(
                      openMenu === menu.label ? null : menu.label,
                    )
                  }
                  className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors"
                  style={{
                    color: "var(--text-secondary)",
                  }}
                >
                  {menu.label}
                  <ChevronDown
                    size={15}
                    className={`transition-transform ${
                      openMenu === menu.label ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openMenu === menu.label && (
                  <div
                    className="absolute left-0 top-full mt-3 w-64 rounded-2xl border p-2 shadow-xl"
                    style={{
                      background: "var(--surface)",
                      borderColor: "var(--border)",
                    }}
                  >
                    {menu.items.map((item) => {
                      const Icon = item.icon;

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                          style={{
                            color: "var(--text-primary)",
                          }}
                        >
                          <Icon
                            size={17}
                            style={{
                              color: "var(--accent-orange)",
                            }}
                          />

                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            <Link
              href="/projects"
              className="rounded-full px-4 py-2 text-sm font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              Projects
            </Link>

            <Link
              href="/roadmaps"
              className="rounded-full px-4 py-2 text-sm font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              Roadmaps
            </Link>
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-full border transition-transform hover:-translate-y-0.5"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface)",
                color: "var(--text-secondary)",
              }}
            >
              <Search size={18} />
            </button>

            <ThemeToggle />
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface)",
                color: "var(--text-primary)",
              }}
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            className="border-t py-5 lg:hidden"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="space-y-6">
              {navigation.map((menu) => (
                <div key={menu.label}>
                  <p
                    className="mb-2 px-2 text-xs font-bold uppercase tracking-[0.16em]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {menu.label}
                  </p>

                  <div className="grid gap-1">
                    {menu.items.map((item) => {
                      const Icon = item.icon;

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium"
                          style={{
                            color: "var(--text-primary)",
                          }}
                        >
                          <Icon
                            size={18}
                            style={{
                              color: "var(--accent-orange)",
                            }}
                          />

                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="grid gap-1 border-t pt-4" style={{ borderColor: "var(--border)" }}>
                <Link
                  href="/projects"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Projects
                </Link>

                <Link
                  href="/roadmaps"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Roadmaps
                </Link>

                <Link
                  href="/docs"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Documentation
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}