"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

import {
  getCompletedLessons,
  getCourseProgress,
} from "@/lib/progress/progress";

interface Props {
  courseSlug: string;
  totalLessons: number;
}

export default function CourseProgress({
  courseSlug,
  totalLessons,
}: Props) {
  const [progress, setProgress] = useState({
    completed: 0,
    total: totalLessons,
    percentage: 0,
  });

  useEffect(() => {
    setProgress(
      getCourseProgress(courseSlug, totalLessons),
    );
  }, [courseSlug, totalLessons]);

  return (
    <div
      className="mt-8 rounded-3xl border p-5 sm:p-6"
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
      }}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p
            className="text-sm font-bold"
            style={{
              color: "var(--text-primary)",
            }}
          >
            Your progress
          </p>

          <p
            className="mt-1 text-xs"
            style={{
              color: "var(--text-muted)",
            }}
          >
            {progress.completed} of {progress.total} lessons
            completed
          </p>
        </div>

        <div
          className="flex items-center gap-2 text-sm font-bold"
          style={{
            color:
              progress.percentage === 100
                ? "var(--accent-mint)"
                : "var(--accent-orange)",
          }}
        >
          {progress.percentage === 100 && (
            <CheckCircle2 size={17} />
          )}

          {progress.percentage}%
        </div>
      </div>

      <div
        className="mt-5 h-2 overflow-hidden rounded-full"
        style={{
          background: "var(--surface-soft)",
        }}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${progress.percentage}%`,
            background:
              progress.percentage === 100
                ? "var(--accent-mint)"
                : "var(--accent-orange)",
          }}
        />
      </div>
    </div>
  );
}