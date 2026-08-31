import { getLessonContent } from "@/lib/lessons/lesson-content";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import LessonLayout from "@/components/learning/LessonLayout";
import LessonHeader from "@/components/learning/LessonHeader";
import LessonProgress from "@/components/learning/LessonProgress";

import {
  getCourse,
  getLesson,
  getCourseLessonParams,
  getAllLessons,
} from "@/lib/learning";

interface Props {
  params: Promise<{
    slug: string;
    lesson: string;
  }>;
}

export function generateStaticParams() {
  return getCourseLessonParams();
}

export async function generateMetadata({
  params,
}: Props) {
  const { slug, lesson } = await params;

  const course = getCourse(slug);
  const lessonData = getLesson(slug, lesson);

  if (!course || !lessonData) {
    return {};
  }

  return {
    title: `${lessonData.title} | ${course.title}`,
    description: lessonData.description,
  };
}

export default async function LessonPage({
  params,
}: Props) {
  const { slug, lesson } = await params;

  // Get course
  const course = getCourse(slug);

  // Get lesson metadata
  const lessonData = getLesson(
    slug,
    lesson,
  );

  // Get and render MDX content
  const lessonContent =
    await getLessonContent(
      slug,
      lesson,
    );

  // Validate requested lesson
  if (
    !course ||
    !lessonData ||
    !lessonContent
  ) {
    notFound();
  }

  // Get all lessons in the course
  const lessons = getAllLessons(
    course.slug,
  );

  // Find current lesson
  const currentIndex = lessons.findIndex(
    (item) => item.slug === lesson,
  );

  // Previous lesson
  const previousLesson =
    currentIndex > 0
      ? lessons[currentIndex - 1]
      : null;

  // Next lesson
  const nextLesson =
    currentIndex < lessons.length - 1
      ? lessons[currentIndex + 1]
      : null;

  return (
    <LessonLayout
      courseTitle={course.title}
    >
      {/* Lesson Header */}
      <LessonHeader
        courseSlug={course.slug}
        courseTitle={course.title}
        lessonTitle={lessonData.title}
        description={lessonData.description}
        duration={lessonData.duration}
      />

      {/* Lesson Content */}
      <article className="lesson-content mt-12">
        {lessonContent}
      </article>

      {/* Lesson Progress */}
      <LessonProgress
        courseSlug={course.slug}
        lessonSlug={lesson}
      />

      {/* Previous / Next Navigation */}
      <div
        className="mt-14 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
        style={{
          borderColor: "var(--border)",
        }}
      >
        {/* Previous Lesson */}
        {previousLesson ? (
          <Link
            href={`/learn/${course.slug}/${previousLesson.slug}`}
            className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-80"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-primary)",
            }}
          >
            <ArrowLeft size={16} />
            Previous
          </Link>
        ) : (
          <span />
        )}

        {/* Next Lesson */}
        {nextLesson && (
          <Link
            href={`/learn/${course.slug}/${nextLesson.slug}`}
            className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
            style={{
              background: "var(--accent-orange)",
            }}
          >
            Next lesson
            <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </LessonLayout>
  );
}