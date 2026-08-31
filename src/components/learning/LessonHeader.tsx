import Link from "next/link";
import { Clock, ChevronRight } from "lucide-react";

interface Props {
  courseSlug: string;
  courseTitle: string;
  lessonTitle: string;
  description: string;
  duration: number;
}

export default function LessonHeader({
  courseSlug,
  courseTitle,
  lessonTitle,
  description,
  duration,
}: Props) {
  return (
    <header>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <Link
          href="/learn"
          style={{ color: "var(--text-muted)" }}
        >
          Learn
        </Link>

        <ChevronRight
          size={13}
          style={{ color: "var(--text-muted)" }}
        />

        <Link
          href={`/learn/${courseSlug}`}
          style={{ color: "var(--text-muted)" }}
        >
          {courseTitle}
        </Link>

        <ChevronRight
          size={13}
          style={{ color: "var(--text-muted)" }}
        />

        <span style={{ color: "var(--text-secondary)" }}>
          Lesson
        </span>
      </div>

      <h1
        className="display-md mt-7 text-balance"
        style={{ color: "var(--text-primary)" }}
      >
        {lessonTitle}
      </h1>

      <p
        className="mt-5 max-w-3xl text-base leading-7 sm:text-lg"
        style={{ color: "var(--text-secondary)" }}
      >
        {description}
      </p>

      <div
        className="mt-6 inline-flex items-center gap-2 text-xs font-semibold"
        style={{ color: "var(--text-muted)" }}
      >
        <Clock size={14} />
        {duration} min read
      </div>
    </header>
  );
}