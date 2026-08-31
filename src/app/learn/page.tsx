import LearningHero from "@/components/learning/LearningHero";
import LearningSection from "@/components/learning/LearningSection";
import { learningCategories } from "@/lib/learning-data";

export const metadata = {
  title: "Learn",
  description:
    "Learn web development from computer fundamentals to advanced full-stack engineering.",
};

export default function LearnPage() {
  return (
    <main>
      <LearningHero />

      <LearningSection categories={learningCategories} />
    </main>
  );
}