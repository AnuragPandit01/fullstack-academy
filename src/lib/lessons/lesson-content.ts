import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import { compileMDX } from "next-mdx-remote/rsc";

import { getLesson } from "@/lib/learning";

import Callout from "@/components/learning/Callout";
import CodeBlock from "@/components/learning/CodeBlock";
import PracticeBox from "@/components/learning/PracticeBox";
import Quiz from "@/components/learning/Quiz";
import TryIt from "@/components/learning/TryIt";

export async function getLessonContent(
  courseSlug: string,
  lessonSlug: string,
) {
  const lesson = getLesson(courseSlug, lessonSlug);

  if (!lesson?.contentPath) {
    return null;
  }

  const filePath = path.join(
    process.cwd(),
    "content",
    lesson.contentPath,
  );

  try {
    const source = await fs.readFile(
      filePath,
      "utf8",
    );

    const { content } = await compileMDX({
      source,

      components: {
        Callout,
        CodeBlock,
        PracticeBox,
        Quiz,
        TryIt,
      },

      options: {
  parseFrontmatter: true,
  blockJS: false,
},
    });

    return content;
  } catch (error) {
    console.error(
      `Failed to load lesson content: ${filePath}`,
      error,
    );

    return null;
  }
}