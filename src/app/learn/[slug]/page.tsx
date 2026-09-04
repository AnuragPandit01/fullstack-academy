import { notFound } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
} from "lucide-react";

import CourseProgress from "@/components/learning/CourseProgress";
import ContinueLearning from "@/components/learning/ContinueLearning";

import {
  getLearningCategory,
  learningCategories,
} from "@/lib/learning-data";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return learningCategories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  const category = getLearningCategory(slug);

  if (!category) {
    return {};
  }

  return {
    title: `${category.title} | FullStack Academy`,
    description: category.description,
  };
}

export default async function LearningCategoryPage({
  params,
}: Props) {
  const { slug } = await params;

  const category = getLearningCategory(slug);

  if (!category) {
    notFound();
  }

  return (
    <main>
      {/* Hero */}
      <section className="section-spacing">
        <div className="page-container">
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-70"
            style={{
              color: "var(--text-secondary)",
            }}
          >
            <ArrowLeft size={16} />
            Back to learning
          </Link>

          <div className="mt-12 max-w-4xl">
            <span
              className="inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
              style={{
                color: category.accent,
                background: `color-mix(in srgb, ${category.accent} 12%, transparent)`,
              }}
            >
              {category.level}
            </span>

            <h1
              className="display-lg mt-5 text-balance"
              style={{
                color: "var(--text-primary)",
              }}
            >
              {category.title}
            </h1>

            <p
              className="mt-6 max-w-3xl text-lg leading-8"
              style={{
                color: "var(--text-secondary)",
              }}
            >
              {category.description}
            </p>
          </div>

          {/* Course Progress */}
          <CourseProgress
            courseSlug={category.slug}
            totalLessons={category.topics.length}
          />

          {/* Continue Learning */}
          <ContinueLearning
            courseSlug={category.slug}
            lessons={category.topics.map((topic, index) => ({
              slug:
                index === 0
                  ? "introduction"
                  : topic
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-|-$/g, ""),
              title: topic,
              description: `Learn ${topic} step by step with practical examples and exercises.`,
              duration: 15,
            }))}
          />

          {/* What You'll Learn */}
          <div
            className="mt-14 rounded-3xl border p-7 sm:p-10"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface)",
            }}
          >
            <p
              className="text-sm font-bold uppercase tracking-[0.15em]"
              style={{
                color: category.accent,
              }}
            >
              What you will learn
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {category.topics.map((topic, index) => (
                <Link
                  key={topic}
                  href={`/learn/${category.slug}/${
                    index === 0
                      ? "introduction"
                      : topic
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/^-|-$/g, "")
                  }`}
                  className="group flex items-center gap-3 rounded-2xl border p-4 transition-transform hover:-translate-y-0.5"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--surface-soft)",
                  }}
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                    style={{
                      background: `color-mix(in srgb, ${category.accent} 12%, transparent)`,
                      color: category.accent,
                    }}
                  >
                    <Circle size={15} />
                  </span>

                  <span
                    className="flex-1 text-sm font-semibold"
                    style={{
                      color: "var(--text-primary)",
                    }}
                  >
                    {topic}
                  </span>

                  <ArrowRight
                    size={16}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                    style={{
                      color: category.accent,
                    }}
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Start / Continue Course */}
          <div className="mt-8">
            <Link
              href={`/learn/${category.slug}/introduction`}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
              style={{
                background: category.accent,
              }}
            >
              Start this course
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}