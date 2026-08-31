import type { Course, Lesson } from "./types";
import { courses } from "./courses";

export function getCourse(
  slug: string,
): Course | undefined {
  return courses.find(
    (course) => course.slug === slug,
  );
}

export function getAllLessons(
  courseSlug: string,
): Lesson[] {
  const course = getCourse(courseSlug);

  if (!course) {
    return [];
  }

  return course.modules.flatMap(
    (module) => module.lessons,
  );
}

export function getLesson(
  courseSlug: string,
  lessonSlug: string,
): Lesson | undefined {
  const lessons = getAllLessons(courseSlug);

  return lessons.find(
    (lesson) => lesson.slug === lessonSlug,
  );
}

export function getModule(
  courseSlug: string,
  moduleSlug: string,
) {
  const course = getCourse(courseSlug);

  return course?.modules.find(
    (module) => module.slug === moduleSlug,
  );
}

export function getTotalLessons(
  courseSlug: string,
): number {
  return getAllLessons(courseSlug).length;
}

export function getCourseLessonParams() {
  return courses.flatMap((course) =>
    course.modules.flatMap((module) =>
      module.lessons.map((lesson) => ({
        slug: course.slug,
        lesson: lesson.slug,
      })),
    ),
  );
}