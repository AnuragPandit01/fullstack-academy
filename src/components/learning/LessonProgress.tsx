"use client";

import { Check, Circle } from "lucide-react";
import { useEffect, useState } from "react";

import {
  isLessonCompleted,
  markLessonComplete,
  unmarkLessonComplete,
} from "@/lib/progress/progress";

interface Props {
  courseSlug: string;
  lessonSlug: string;
}

export default function LessonProgress({
  courseSlug,
  lessonSlug,
}: Props) {
  const [completed, setCompleted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setCompleted(
      isLessonCompleted(courseSlug, lessonSlug),
    );

    setReady(true);
  }, [courseSlug, lessonSlug]);

  function toggleComplete() {
    if (completed) {
      unmarkLessonComplete(courseSlug, lessonSlug);
      setCompleted(false);
    } else {
      markLessonComplete(courseSlug, lessonSlug);
      setCompleted(true);
    }
  }

  if (!ready) {
    return (
      <div className="h-12 w-full animate-pulse rounded-2xl" />
    );
  }

  return (
    <div
      className="my-10 rounded-3xl border p-5 sm:p-6"
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
      }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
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
              <Check size={19} />
            ) : (
              <Circle size={19} />
            )}
          </div>

          <div>
            <p
              className="text-sm font-bold"
              style={{
                color: "var(--text-primary)",
              }}
            >
              {completed
                ? "Lesson completed"
                : "Finished this lesson?"}
            </p>

            <p
              className="mt-1 text-xs leading-5"
              style={{
                color: "var(--text-muted)",
              }}
            >
              {completed
                ? "You can mark it incomplete if you want to review it again."
                : "Mark this lesson as complete to track your progress."}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleComplete}
          className="min-h-11 rounded-xl px-5 text-sm font-bold"
          style={{
            background: completed
              ? "var(--surface-soft)"
              : "var(--accent-mint)",
            color: completed
              ? "var(--text-primary)"
              : "#ffffff",
          }}
        >
          {completed
            ? "Mark as incomplete"
            : "Mark as complete"}
        </button>
      </div>
    </div>
  );
}