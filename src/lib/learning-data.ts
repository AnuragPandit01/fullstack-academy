export type LearningCategory = {
  slug: string;
  title: string;
  description: string;
  level: "beginner" | "intermediate" | "advanced" | "all";
  accent: string;
  topics: string[];
};

export const learningCategories: LearningCategory[] = [
  {
    slug: "fundamentals",
    title: "Fundamentals",
    description:
      "Start from zero. Understand computers, the internet, programming, and how the web actually works.",
    level: "beginner",
    accent: "var(--accent-orange)",
    topics: [
      "Computer Fundamentals",
      "Internet Fundamentals",
      "Web Fundamentals",
      "Programming Fundamentals",
    ],
  },

  {
    slug: "html",
    title: "HTML",
    description:
      "Learn how web pages are structured, semantic HTML, forms, accessibility, and modern HTML.",
    level: "beginner",
    accent: "var(--accent-coral)",
    topics: [
      "Elements",
      "Attributes",
      "Semantic HTML",
      "Forms",
      "Accessibility",
    ],
  },

  {
    slug: "css",
    title: "CSS",
    description:
      "Master layouts, responsive design, animations, architecture, and modern CSS.",
    level: "beginner",
    accent: "var(--accent-violet)",
    topics: [
      "Selectors",
      "Box Model",
      "Flexbox",
      "Grid",
      "Responsive Design",
    ],
  },

  {
    slug: "javascript",
    title: "JavaScript",
    description:
      "Build strong programming skills and learn the language that powers modern web applications.",
    level: "beginner",
    accent: "var(--accent-gold)",
    topics: [
      "Variables",
      "Functions",
      "Objects",
      "DOM",
      "Async JavaScript",
    ],
  },

  {
    slug: "typescript",
    title: "TypeScript",
    description:
      "Add powerful static typing and scalable development practices to JavaScript applications.",
    level: "intermediate",
    accent: "var(--accent-violet)",
    topics: [
      "Types",
      "Interfaces",
      "Generics",
      "Utility Types",
      "Advanced Types",
    ],
  },

  {
    slug: "frontend",
    title: "Frontend Development",
    description:
      "Learn how to build complete, responsive, accessible, production-quality interfaces.",
    level: "all",
    accent: "var(--accent-orange)",
    topics: [
      "UI Architecture",
      "Responsive Design",
      "Accessibility",
      "Performance",
      "Testing",
    ],
  },

  {
    slug: "react",
    title: "React",
    description:
      "Build modern component-based applications and understand the React ecosystem.",
    level: "intermediate",
    accent: "var(--accent-mint)",
    topics: [
      "Components",
      "Props",
      "State",
      "Hooks",
      "Architecture",
    ],
  },

  {
    slug: "angular",
    title: "Angular",
    description:
      "Build structured enterprise-grade applications with Angular.",
    level: "intermediate",
    accent: "var(--accent-coral)",
    topics: [
      "Components",
      "Services",
      "Routing",
      "Forms",
      "RxJS",
    ],
  },

  {
    slug: "vue",
    title: "Vue",
    description:
      "Learn the progressive JavaScript framework and its modern ecosystem.",
    level: "intermediate",
    accent: "var(--accent-mint)",
    topics: [
      "Components",
      "Composition API",
      "State",
      "Routing",
      "Nuxt",
    ],
  },

  {
    slug: "bootstrap",
    title: "Bootstrap",
    description:
      "Build responsive interfaces quickly using Bootstrap's components and utilities.",
    level: "beginner",
    accent: "var(--accent-violet)",
    topics: [
      "Grid",
      "Components",
      "Utilities",
      "Forms",
      "Responsive UI",
    ],
  },

  {
    slug: "tailwind",
    title: "Tailwind CSS",
    description:
      "Build custom interfaces efficiently using utility-first CSS.",
    level: "beginner",
    accent: "var(--accent-mint)",
    topics: [
      "Utilities",
      "Responsive Design",
      "Components",
      "Themes",
      "Architecture",
    ],
  },

  {
    slug: "backend",
    title: "Backend Development",
    description:
      "Understand servers, business logic, authentication, APIs, security, and backend architecture.",
    level: "all",
    accent: "var(--accent-mint)",
    topics: [
      "Servers",
      "APIs",
      "Authentication",
      "Security",
      "Architecture",
    ],
  },

  {
    slug: "nodejs",
    title: "Node.js",
    description:
      "Build server-side applications and understand the Node.js runtime.",
    level: "intermediate",
    accent: "var(--accent-lime)",
    topics: [
      "Runtime",
      "Modules",
      "File System",
      "HTTP",
      "Async Programming",
    ],
  },

  {
    slug: "express",
    title: "Express.js",
    description:
      "Create APIs and backend applications using Express.",
    level: "intermediate",
    accent: "var(--accent-mint)",
    topics: [
      "Routing",
      "Middleware",
      "REST APIs",
      "Authentication",
      "Error Handling",
    ],
  },

  {
    slug: "nestjs",
    title: "NestJS",
    description:
      "Build scalable and maintainable enterprise backend applications.",
    level: "advanced",
    accent: "var(--accent-coral)",
    topics: [
      "Modules",
      "Controllers",
      "Providers",
      "Guards",
      "Architecture",
    ],
  },

  {
    slug: "php",
    title: "PHP",
    description:
      "Learn server-side programming and build dynamic web applications.",
    level: "beginner",
    accent: "var(--accent-violet)",
    topics: [
      "Syntax",
      "Functions",
      "Forms",
      "Sessions",
      "OOP",
    ],
  },

  {
    slug: "laravel",
    title: "Laravel",
    description:
      "Build modern PHP applications using Laravel's powerful ecosystem.",
    level: "intermediate",
    accent: "var(--accent-coral)",
    topics: [
      "Routing",
      "MVC",
      "Eloquent",
      "Authentication",
      "APIs",
    ],
  },

  {
    slug: "databases",
    title: "Database Fundamentals",
    description:
      "Understand how applications store, organize, query, protect, and retrieve data.",
    level: "all",
    accent: "var(--accent-gold)",
    topics: [
      "Database Concepts",
      "SQL",
      "Relationships",
      "Indexes",
      "Transactions",
    ],
  },

  {
    slug: "mysql",
    title: "MySQL",
    description:
      "Learn relational databases and SQL using MySQL.",
    level: "beginner",
    accent: "var(--accent-gold)",
    topics: [
      "SQL",
      "Tables",
      "Relationships",
      "Joins",
      "Indexes",
    ],
  },

  {
    slug: "postgresql",
    title: "PostgreSQL",
    description:
      "Master a powerful production-grade relational database.",
    level: "intermediate",
    accent: "var(--accent-mint)",
    topics: [
      "SQL",
      "Constraints",
      "Indexes",
      "Transactions",
      "Advanced Queries",
    ],
  },

  {
    slug: "mongodb",
    title: "MongoDB",
    description:
      "Learn document-oriented databases and modern NoSQL application patterns.",
    level: "intermediate",
    accent: "var(--accent-lime)",
    topics: [
      "Documents",
      "Collections",
      "Queries",
      "Indexes",
      "Aggregation",
    ],
  },

  {
    slug: "redis",
    title: "Redis",
    description:
      "Understand in-memory data structures, caching, sessions, and high-speed data access.",
    level: "advanced",
    accent: "var(--accent-coral)",
    topics: [
      "Caching",
      "Data Structures",
      "Sessions",
      "Pub/Sub",
      "Performance",
    ],
  },

  {
    slug: "api",
    title: "APIs & Integration",
    description:
      "Understand how applications communicate and integrate with external services.",
    level: "all",
    accent: "var(--accent-orange)",
    topics: [
      "HTTP",
      "REST",
      "GraphQL",
      "Webhooks",
      "Third-party APIs",
    ],
  },

  {
    slug: "nextjs",
    title: "Next.js",
    description:
      "Build modern full-stack React applications with Next.js.",
    level: "advanced",
    accent: "var(--accent-violet)",
    topics: [
      "App Router",
      "Server Components",
      "Routing",
      "Data Fetching",
      "Deployment",
    ],
  },

  {
    slug: "git",
    title: "Git & GitHub",
    description:
      "Learn professional version control and collaborative development.",
    level: "beginner",
    accent: "var(--accent-orange)",
    topics: [
      "Repositories",
      "Branches",
      "Commits",
      "Merging",
      "Collaboration",
    ],
  },

  {
    slug: "devops",
    title: "DevOps",
    description:
      "Learn how applications are tested, deployed, monitored, and maintained.",
    level: "advanced",
    accent: "var(--accent-lime)",
    topics: [
      "Linux",
      "Docker",
      "CI/CD",
      "Deployment",
      "Monitoring",
    ],
  },

  {
    slug: "security",
    title: "Web Security",
    description:
      "Understand common vulnerabilities and how to build safer applications.",
    level: "advanced",
    accent: "var(--accent-coral)",
    topics: [
      "Authentication",
      "Authorization",
      "XSS",
      "CSRF",
      "OWASP",
    ],
  },

  {
    slug: "testing",
    title: "Testing & Debugging",
    description:
      "Learn how professional developers find problems and confidently ship software.",
    level: "all",
    accent: "var(--accent-gold)",
    topics: [
      "Debugging",
      "Unit Testing",
      "Integration Testing",
      "E2E Testing",
      "Test Strategy",
    ],
  },

  {
    slug: "gsap",
    title: "GSAP",
    description:
      "Create advanced motion and interaction experiences for the web.",
    level: "advanced",
    accent: "var(--accent-orange)",
    topics: [
      "Tweens",
      "Timelines",
      "ScrollTrigger",
      "Motion",
      "Interaction",
    ],
  },

  {
    slug: "threejs",
    title: "Three.js",
    description:
      "Explore 3D graphics, WebGL, interactive scenes, and immersive web experiences.",
    level: "advanced",
    accent: "var(--accent-violet)",
    topics: [
      "Scenes",
      "Cameras",
      "Lights",
      "Models",
      "Shaders",
    ],
  },

  {
    slug: "architecture",
    title: "Software Architecture",
    description:
      "Move from writing code to designing reliable, maintainable systems.",
    level: "advanced",
    accent: "var(--accent-lime)",
    topics: [
      "Architecture",
      "Design Patterns",
      "Scalability",
      "System Design",
      "Trade-offs",
    ],
  },
];

export function getLearningCategory(slug: string) {
  return learningCategories.find(
    (category) => category.slug === slug,
  );
}