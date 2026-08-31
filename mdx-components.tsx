import type { MDXComponents } from "mdx/types";

import CodeBlock from "@/components/learning/CodeBlock";
import Callout from "@/components/learning/Callout";
import PracticeBox from "@/components/learning/PracticeBox";
import Quiz from "@/components/learning/Quiz";
import TryIt from "@/components/learning/TryIt";

export function useMDXComponents(
  components: MDXComponents,
): MDXComponents {
  return {
    ...components,

    CodeBlock,
    Callout,
    PracticeBox,
    Quiz,
    TryIt,
  };
}