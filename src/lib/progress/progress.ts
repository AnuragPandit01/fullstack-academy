const STORAGE_KEY = "fullstack-academy-progress";

type ProgressData = Record<string, string[]>;

function getProgressData(): ProgressData {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return {};
    }

    return JSON.parse(stored);
  } catch {
    return {};
  }
}

function saveProgressData(data: ProgressData) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(data),
  );
}

export function getCompletedLessons(
  courseSlug: string,
): string[] {
  const data = getProgressData();

  return data[courseSlug] ?? [];
}

export function isLessonCompleted(
  courseSlug: string,
  lessonSlug: string,
): boolean {
  return getCompletedLessons(courseSlug).includes(
    lessonSlug,
  );
}

export function markLessonComplete(
  courseSlug: string,
  lessonSlug: string,
) {
  const data = getProgressData();

  const current = data[courseSlug] ?? [];

  if (!current.includes(lessonSlug)) {
    data[courseSlug] = [...current, lessonSlug];
  }

  saveProgressData(data);
}

export function unmarkLessonComplete(
  courseSlug: string,
  lessonSlug: string,
) {
  const data = getProgressData();

  const current = data[courseSlug] ?? [];

  data[courseSlug] = current.filter(
    (item) => item !== lessonSlug,
  );

  saveProgressData(data);
}

export function getCourseProgress(
  courseSlug: string,
  totalLessons: number,
) {
  const completed = getCompletedLessons(courseSlug).length;

  const percentage =
    totalLessons === 0
      ? 0
      : Math.round((completed / totalLessons) * 100);

  return {
    completed,
    total: totalLessons,
    percentage,
  };
}