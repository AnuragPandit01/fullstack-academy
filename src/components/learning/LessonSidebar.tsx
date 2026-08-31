"use client";

import Link from "next/link";
import { Check, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import {
  getCourse,
  getAllLessons,
} from "@/lib/learning";
import { getCompletedLessons } from "@/lib/progress/progress";

interface Props {
  courseTitle: string;
}

export default function LessonSidebar({
  courseTitle,
}: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [completedLessons, setCompletedLessons] =
    useState<string[]>([]);

 const course = getCourse(courseTitle.toLowerCase());
 const lessons = course
  ? getAllLessons(course.slug)
  : [];

  useEffect(() => {
  if (!course) {
    return;
  }

  setCompletedLessons(
    getCompletedLessons(course.slug),
  );
}, [course?.slug]);

  if (!course) {
    return null;
  }

  return (
    <>
      {/* Mobile Sidebar */}
      <div className="sticky top-20 z-30 py-4 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-lesson-navigation"
          className="flex w-full items-center justify-between rounded-2xl border px-4 py-3 transition-opacity hover:opacity-80"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
            color: "var(--text-primary)",
          }}
        >
          <span className="text-sm font-bold">
            {course.title} lessons
          </span>

          {mobileOpen ? (
            <X size={18} />
          ) : (
            <Menu size={18} />
          )}
        </button>

        {mobileOpen && (
          <div
            id="mobile-lesson-navigation"
            className="mt-2 max-h-[60vh] overflow-y-auto rounded-2xl border p-3"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface)",
            }}
          >
            <LessonLinks
              courseSlug={course.slug}
              lessons={lessons}
              completedLessons={completedLessons}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        )}
      </div>

      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:block"
        style={{
          borderRight: "1px solid var(--border)",
        }}
      >
        <div className="sticky top-20 max-h-[calc(100vh-5rem)] overflow-y-auto py-8 pr-6">
          <p
            className="text-xs font-bold uppercase tracking-[0.16em]"
            style={{
              color: "var(--text-muted)",
            }}
          >
            Course
          </p>

          <h2
            className="mt-2 text-lg font-bold"
            style={{
              color: "var(--text-primary)",
            }}
          >
            {course.title}
          </h2>

          {/* Progress summary */}
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <span
                className="text-xs"
                style={{
                  color: "var(--text-muted)",
                }}
              >
                Progress
              </span>

              <span
                className="text-xs font-bold"
                style={{
                  color:
                    completedLessons.length ===
                    lessons.length
                      ? "var(--accent-mint)"
                      : "var(--accent-orange)",
                }}
              >
                {lessons.length > 0
                  ? Math.round(
                      (completedLessons.length /
                        lessons.length) *
                        100,
                    )
                  : 0}
                %
              </span>
            </div>

            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full"
              style={{
                background: "var(--surface-soft)",
              }}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${
                    lessons.length > 0
                      ? Math.min(
                          100,
                          (completedLessons.length /
                            lessons.length) *
                            100,
                        )
                      : 0
                  }%`,
                  background:
                    completedLessons.length ===
                    lessons.length
                      ? "var(--accent-mint)"
                      : "var(--accent-orange)",
                }}
              />
            </div>

            <p
              className="mt-2 text-[11px]"
              style={{
                color: "var(--text-muted)",
              }}
            >
              {completedLessons.length} of{" "}
              {lessons.length} lessons completed
            </p>
          </div>

          <div className="mt-6">
            <LessonLinks
              courseSlug={course.slug}
              lessons={lessons}
              completedLessons={completedLessons}
            />
          </div>
        </div>
      </aside>
    </>
  );
}

interface LessonLinkProps {
  courseSlug: string;
  lessons: {
    slug: string;
    title: string;
  }[];
  completedLessons: string[];
  onNavigate?: () => void;
}

function LessonLinks({
  courseSlug,
  lessons,
  completedLessons,
  onNavigate,
}: LessonLinkProps) {
  return (
    <nav
      className="space-y-1"
      aria-label="Course lessons"
    >
      {lessons.map((lesson, index) => {
        const completed = completedLessons.includes(
          lesson.slug,
        );

        return (
          <Link
            key={lesson.slug}
            href={`/learn/${courseSlug}/${lesson.slug}`}
            onClick={onNavigate}
            className="group flex items-start gap-3 rounded-xl px-3 py-3 transition-colors"
            style={{
              color: completed
                ? "var(--text-primary)"
                : "var(--text-secondary)",
            }}
          >
            {/* Lesson status */}
            <span
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition-colors"
              style={{
                background: completed
                  ? "color-mix(in srgb, var(--accent-mint) 15%, transparent)"
                  : "var(--surface-soft)",
                color: completed
                  ? "var(--accent-mint)"
                  : "var(--text-muted)",
              }}
            >
              {completed ? (
                <Check size={13} strokeWidth={3} />
              ) : (
                index + 1
              )}
            </span>

            {/* Lesson title */}
            <span
              className="min-w-0 flex-1 text-sm leading-5"
              style={{
                color: completed
                  ? "var(--text-primary)"
                  : "var(--text-secondary)",
              }}
            >
              {lesson.title}
            </span>

            {/* Completion indicator */}
            {completed && (
              <Check
                size={14}
                className="mt-1 shrink-0"
                style={{
                  color: "var(--accent-mint)",
                }}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}