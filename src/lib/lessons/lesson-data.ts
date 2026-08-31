export type Lesson = {
  slug: string;
  title: string;
  description: string;
  duration: number;
};

export type Course = {
  slug: string;
  title: string;
  description: string;
  lessons: Lesson[];
};

export const courses: Record<string, Course> = {
  html: {
    slug: "html",
    title: "HTML",
    description:
      "Learn how the web is structured using modern semantic HTML.",
    lessons: [
      {
        slug: "introduction",
        title: "Introduction to HTML",
        description:
          "Understand what HTML is and how it creates the structure of web pages.",
        duration: 10,
      },
      {
        slug: "elements",
        title: "HTML Elements",
        description:
          "Learn about elements, tags, nesting, and document structure.",
        duration: 15,
      },
      {
        slug: "attributes",
        title: "HTML Attributes",
        description:
          "Understand attributes and how they provide additional information to elements.",
        duration: 15,
      },
      {
        slug: "headings",
        title: "Headings",
        description:
          "Learn how to structure page headings correctly.",
        duration: 10,
      },
      {
        slug: "paragraphs",
        title: "Paragraphs and Text",
        description:
          "Work with paragraphs, emphasis, strong text, and other text elements.",
        duration: 12,
      },
      {
        slug: "links",
        title: "Links",
        description:
          "Create internal, external, downloadable, and accessible links.",
        duration: 15,
      },
      {
        slug: "images",
        title: "Images",
        description:
          "Learn how to add images and make them accessible.",
        duration: 15,
      },
      {
        slug: "lists",
        title: "Lists",
        description:
          "Create ordered, unordered, and nested lists.",
        duration: 12,
      },
      {
        slug: "tables",
        title: "Tables",
        description:
          "Build accessible HTML tables.",
        duration: 20,
      },
      {
        slug: "forms",
        title: "Forms",
        description:
          "Create forms and understand inputs, labels, validation, and submission.",
        duration: 25,
      },
      {
        slug: "semantic-html",
        title: "Semantic HTML",
        description:
          "Learn how semantic elements improve structure, accessibility, and SEO.",
        duration: 20,
      },
      {
        slug: "html-document",
        title: "Complete HTML Document",
        description:
          "Put everything together into a complete HTML document.",
        duration: 20,
      },
    ],
  },
};

export function getCourse(slug: string) {
  return courses[slug];
}

export function getLesson(
  courseSlug: string,
  lessonSlug: string,
) {
  const course = getCourse(courseSlug);

  return course?.lessons.find(
    (lesson) => lesson.slug === lessonSlug,
  );
}