import LearningCategoryCard from "./LearningCategoryCard";
import { learningCategories } from "@/lib/learning-data";

export default function LearningCategoryGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {learningCategories.map((category) => (
        <LearningCategoryCard
          key={category.slug}
          category={category}
        />
      ))}
    </div>
  );
}