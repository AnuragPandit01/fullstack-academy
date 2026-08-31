export type LearningLevel =
  | "Beginner"
  | "Intermediate"
  | "Advanced"
  | "Beginner to Advanced";

export type Lesson = {
  slug: string;
  title: string;
  description: string;
  duration: number;
  contentPath?: string;
};

export type Module = {
  slug: string;
  title: string;
  description?: string;
  lessons: Lesson[];
};

export type Course = {
  slug: string;
  title: string;
  description: string;
  level: LearningLevel;
  accent: string;
  modules: Module[];
};