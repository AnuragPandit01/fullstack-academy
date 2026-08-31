import LessonSidebar from "./LessonSidebar";

interface LessonLayoutProps {
  courseTitle: string;
  children: React.ReactNode;
}

export default function LessonLayout({
  courseTitle,
  children,
}: LessonLayoutProps) {
  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--background)" }}
    >
      <div className="page-container">
        <div className="grid lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12">
          <LessonSidebar courseTitle={courseTitle} />

          <main className="min-w-0 py-10 sm:py-14 lg:py-16">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}