"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { useEffect, useState } from "react";

import {
  getCompletedLessons,
} from "@/lib/progress/progress";

interface Lesson {
  slug: string;
  title: string;
  description: string;
  duration: number;
}

interface Props {
  courseSlug: string;
  lessons: Lesson[];
}

export default function ContinueLearning({
  courseSlug,
  lessons,
}: Props) {
  const [nextLesson, setNextLesson] =
    useState<Lesson | null>(null);

  const [completed, setCompleted] = useState(0);

  useEffect(() => {
    const completedLessons =
      getCompletedLessons(courseSlug);

    setCompleted(completedLessons.length);

    const next =
      lessons.find(
        (lesson) =>
          !completedLessons.includes(lesson.slug),
      ) ?? null;

    setNextLesson(next);
  }, [courseSlug, lessons]);

  if (completed === lessons.length) {
    return (
      <section
        className="mt-8 rounded-3xl border p-6 sm:p-8"
        style={{
          borderColor: "var(--border)",
          background:
            "color-mix(in srgb, var(--accent-mint) 8%, var(--surface))",
        }}
      >
        <p
          className="text-xs font-black uppercase tracking-[0.14em]"
          style={{
            color: "var(--accent-mint)",
          }}
        >
          Course completed
        </p>

        <h2
          className="mt-3 text-2xl font-bold"
          style={{
            color: "var(--text-primary)",
          }}
        >
          🎉 You completed this course!
        </h2>

        <p
          className="mt-2 text-sm leading-6"
          style={{
            color: "var(--text-secondary)",
          }}
        >
          Great work. You can review any lesson whenever you
          want.
        </p>
      </section>
    );
  }

  if (!nextLesson) {
    return null;
  }

  return (
    <section
      className="mt-8 rounded-3xl border p-6 sm:p-8"
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
            style={{
              background:
                "color-mix(in srgb, var(--accent-orange) 13%, transparent)",
              color: "var(--accent-orange)",
            }}
          >
            <Play size={19} />
          </div>

          <div>
            <p
              className="text-xs font-black uppercase tracking-[0.14em]"
              style={{
                color: "var(--accent-orange)",
              }}
            >
              Continue learning
            </p>

            <h2
              className="mt-2 text-xl font-bold"
              style={{
                color: "var(--text-primary)",
              }}
            >
              {nextLesson.title}
            </h2>

            <p
              className="mt-2 max-w-xl text-sm leading-6"
              style={{
                color: "var(--text-secondary)",
              }}
            >
              {nextLesson.description}
            </p>

            <p
              className="mt-3 text-xs font-semibold"
              style={{
                color: "var(--text-muted)",
              }}
            >
              {nextLesson.duration} min read
            </p>
          </div>
        </div>

        <Link
          href={`/learn/${courseSlug}/${nextLesson.slug}`}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold text-white"
          style={{
            background: "var(--accent-orange)",
          }}
        >
          Continue
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}