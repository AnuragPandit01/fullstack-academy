import type { Course } from "./types";

export const courses: Course[] = [
  // ============================================================
  // 01. HTML
  // ============================================================

  {
    slug: "html",
    title: "HTML",
    description:
      "Learn HTML from the fundamentals to advanced semantic, accessible, and production-ready markup.",
    level: "Beginner to Advanced",
    accent: "var(--accent-orange)",

    modules: [
      {
        slug: "html-fundamentals",
        title: "HTML Fundamentals",
        description:
          "Understand the foundations of HTML and how browsers interpret web documents.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to HTML",
            description:
              "Understand what HTML is, why it exists, and how it structures web pages.",
            duration: 10,
            contentPath: "html/01-introduction.mdx",
          },
          {
            slug: "elements",
            title: "HTML Elements",
            description:
              "Learn about elements, tags, nesting, and document structure.",
            duration: 15,
            contentPath: "html/02-elements.mdx",
          },
          {
            slug: "attributes",
            title: "HTML Attributes",
            description:
              "Learn how attributes provide additional information to HTML elements.",
            duration: 15,
            contentPath: "html/03-attributes.mdx",
          },
          {
            slug: "headings",
            title: "Headings",
            description:
              "Learn how to create and organize headings correctly.",
            duration: 10,
            contentPath: "html/04-headings.mdx",
          },
          {
            slug: "paragraphs",
            title: "Paragraphs and Text",
            description:
              "Work with paragraphs, text formatting, emphasis, and inline elements.",
            duration: 12,
            contentPath: "html/05-paragraphs.mdx",
          },
        ],
      },

      {
        slug: "html-content",
        title: "HTML Content",
        description:
          "Learn how to work with links, images, lists, tables, and other content.",

        lessons: [
          {
            slug: "links",
            title: "Links",
            description:
              "Create internal, external, downloadable, and accessible links.",
            duration: 15,
            contentPath: "html/06-links.mdx",
          },
          {
            slug: "images",
            title: "Images",
            description:
              "Learn how to use images effectively and accessibly.",
            duration: 15,
            contentPath: "html/07-images.mdx",
          },
          {
            slug: "lists",
            title: "Lists",
            description:
              "Create ordered, unordered, and nested lists.",
            duration: 12,
            contentPath: "html/08-lists.mdx",
          },
          {
            slug: "tables",
            title: "Tables",
            description:
              "Build structured and accessible HTML tables.",
            duration: 20,
            contentPath: "html/09-tables.mdx",
          },
        ],
      },

      {
        slug: "html-forms",
        title: "HTML Forms",
        description:
          "Build forms, understand inputs, validation, and accessible form design.",

        lessons: [
          {
            slug: "forms",
            title: "Forms",
            description:
              "Learn the foundations of HTML forms.",
            duration: 25,
            contentPath: "html/10-forms.mdx",
          },
        ],
      },

      {
        slug: "semantic-html",
        title: "Semantic HTML",
        description:
          "Build meaningful, accessible, and SEO-friendly document structures.",

        lessons: [
          {
            slug: "semantic-html",
            title: "Semantic HTML",
            description:
              "Understand semantic elements and why they matter.",
            duration: 20,
            contentPath: "html/11-semantic-html.mdx",
          },
          {
            slug: "html-document",
            title: "Complete HTML Document",
            description:
              "Bring everything together to create a complete HTML document.",
            duration: 20,
            contentPath: "html/12-html-document.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 02. CSS
  // ============================================================

  {
    slug: "css",
    title: "CSS",
    description:
      "Master CSS from the fundamentals to advanced layouts, responsive design, animations, architecture, and modern CSS.",
    level: "Beginner to Advanced",
    accent: "var(--accent-violet)",

    modules: [
      {
        slug: "css-fundamentals",
        title: "CSS Fundamentals",
        description:
          "Build a strong foundation in CSS syntax, selectors, properties, values, and the cascade.",

        lessons: [
          {
            slug: "introduction",
            title: "What Is CSS?",
            description:
              "Understand what CSS is, why it exists, and how it works with HTML.",
            duration: 20,
            contentPath: "css/01-what-is-css.mdx",
          },
          {
            slug: "css-syntax",
            title: "CSS Syntax and Rules",
            description:
              "Learn CSS rules, selectors, properties, values, and declarations.",
            duration: 20,
            contentPath: "css/02-css-syntax.mdx",
          },
          {
            slug: "css-selectors",
            title: "CSS Selectors",
            description:
              "Learn how to target HTML elements using CSS selectors.",
            duration: 25,
            contentPath: "css/03-css-selectors.mdx",
          },
          {
            slug: "classes-and-ids",
            title: "Classes and IDs",
            description:
              "Understand class and ID selectors and when to use each.",
            duration: 20,
            contentPath: "css/04-classes-and-ids.mdx",
          },
          {
            slug: "colors",
            title: "CSS Colors",
            description:
              "Learn named colors, hexadecimal, RGB, RGBA, HSL, and modern color formats.",
            duration: 20,
            contentPath: "css/05-colors.mdx",
          },
          {
            slug: "units",
            title: "CSS Units",
            description:
              "Understand absolute and relative CSS units and when to use them.",
            duration: 25,
            contentPath: "css/06-units.mdx",
          },
          {
            slug: "typography",
            title: "CSS Typography",
            description:
              "Learn how to control fonts, text size, spacing, weight, and readability.",
            duration: 25,
            contentPath: "css/07-typography.mdx",
          },
          {
            slug: "css-values",
            title: "CSS Values",
            description:
              "Understand numbers, lengths, percentages, functions, keywords, and other CSS values.",
            duration: 20,
            contentPath: "css/08-values.mdx",
          },
        ],
      },

      {
        slug: "css-box-model",
        title: "CSS Box Model",
        description:
          "Understand how CSS calculates element dimensions and spacing.",

        lessons: [
          {
            slug: "width-and-height",
            title: "Width and Height",
            description:
              "Control element dimensions using width, height, min, and max properties.",
            duration: 20,
            contentPath: "css/09-width-height.mdx",
          },
          {
            slug: "margin",
            title: "Margin",
            description:
              "Understand external spacing and margin behavior.",
            duration: 20,
            contentPath: "css/10-margin.mdx",
          },
          {
            slug: "padding",
            title: "Padding",
            description:
              "Understand internal spacing and padding behavior.",
            duration: 20,
            contentPath: "css/11-padding.mdx",
          },
          {
            slug: "border",
            title: "Borders",
            description:
              "Create and control borders using width, style, color, and radius.",
            duration: 20,
            contentPath: "css/12-border.mdx",
          },
          {
            slug: "box-sizing",
            title: "Box Sizing",
            description:
              "Understand content-box, border-box, and predictable element sizing.",
            duration: 20,
            contentPath: "css/13-box-sizing.mdx",
          },
          {
            slug: "overflow",
            title: "Overflow",
            description:
              "Control content that extends beyond an element's dimensions.",
            duration: 20,
            contentPath: "css/14-overflow.mdx",
          },
        ],
      },

      {
        slug: "css-layout",
        title: "CSS Layout",
        description:
          "Learn how modern CSS creates page and component layouts.",

        lessons: [
          {
            slug: "display",
            title: "Display",
            description:
              "Understand block, inline, inline-block, none, and other display behaviors.",
            duration: 25,
            contentPath: "css/15-display.mdx",
          },
          {
            slug: "normal-flow",
            title: "Normal Flow",
            description:
              "Understand how elements naturally participate in document layout.",
            duration: 20,
            contentPath: "css/16-normal-flow.mdx",
          },
          {
            slug: "position",
            title: "Position",
            description:
              "Learn static, relative, absolute, fixed, and sticky positioning.",
            duration: 30,
            contentPath: "css/17-position.mdx",
          },
          {
            slug: "flexbox",
            title: "Flexbox",
            description:
              "Build flexible one-dimensional layouts using Flexbox.",
            duration: 35,
            contentPath: "css/18-flexbox.mdx",
          },
          {
            slug: "flexbox-alignment",
            title: "Flexbox Alignment",
            description:
              "Master main-axis and cross-axis alignment in Flexbox.",
            duration: 25,
            contentPath: "css/19-flexbox-alignment.mdx",
          },
          {
            slug: "css-grid",
            title: "CSS Grid",
            description:
              "Build powerful two-dimensional layouts with CSS Grid.",
            duration: 35,
            contentPath: "css/20-grid.mdx",
          },
          {
            slug: "grid-alignment",
            title: "Grid Alignment",
            description:
              "Control alignment, tracks, gaps, placement, and areas in CSS Grid.",
            duration: 25,
            contentPath: "css/21-grid-alignment.mdx",
          },
          {
            slug: "advanced-layout",
            title: "Advanced CSS Layout",
            description:
              "Combine modern CSS layout techniques to build complex interfaces.",
            duration: 35,
            contentPath: "css/22-advanced-layout.mdx",
          },
        ],
      },

      {
        slug: "responsive-css",
        title: "Responsive CSS",
        description:
          "Build interfaces that adapt naturally to different screen sizes.",

        lessons: [
          {
            slug: "responsive-design",
            title: "Responsive Design",
            description:
              "Understand the principles behind responsive web design.",
            duration: 25,
            contentPath: "css/23-responsive-design.mdx",
          },
          {
            slug: "media-queries",
            title: "Media Queries",
            description:
              "Use media queries to adapt layouts and styles to different conditions.",
            duration: 30,
            contentPath: "css/24-media-queries.mdx",
          },
          {
            slug: "mobile-first",
            title: "Mobile-First Design",
            description:
              "Build responsive interfaces starting from small screens.",
            duration: 25,
            contentPath: "css/25-mobile-first.mdx",
          },
          {
            slug: "responsive-typography",
            title: "Responsive Typography",
            description:
              "Create readable typography that adapts across screen sizes.",
            duration: 25,
            contentPath: "css/26-responsive-typography.mdx",
          },
          {
            slug: "responsive-images",
            title: "Responsive Images",
            description:
              "Make images flexible, efficient, and responsive.",
            duration: 20,
            contentPath: "css/27-responsive-images.mdx",
          },
          {
            slug: "container-design",
            title: "Responsive Containers",
            description:
              "Build flexible page containers and content widths.",
            duration: 20,
            contentPath: "css/28-containers.mdx",
          },
        ],
      },

      {
        slug: "css-visual-design",
        title: "CSS Visual Design",
        description:
          "Learn the visual styling features used to create polished interfaces.",

        lessons: [
          {
            slug: "backgrounds",
            title: "Backgrounds",
            description:
              "Work with background colors, images, positioning, and sizing.",
            duration: 25,
            contentPath: "css/29-backgrounds.mdx",
          },
          {
            slug: "gradients",
            title: "Gradients",
            description:
              "Create linear, radial, and modern CSS gradients.",
            duration: 20,
            contentPath: "css/30-gradients.mdx",
          },
          {
            slug: "shadows",
            title: "Shadows",
            description:
              "Use box-shadow and text-shadow to create visual depth.",
            duration: 20,
            contentPath: "css/31-shadows.mdx",
          },
          {
            slug: "border-radius",
            title: "Border Radius",
            description:
              "Create rounded interfaces and advanced corner shapes.",
            duration: 15,
            contentPath: "css/32-border-radius.mdx",
          },
          {
            slug: "opacity-and-filters",
            title: "Opacity and Filters",
            description:
              "Control transparency and apply visual CSS filters.",
            duration: 20,
            contentPath: "css/33-opacity-filters.mdx",
          },
          {
            slug: "css-variables",
            title: "CSS Variables",
            description:
              "Create reusable design values using CSS custom properties.",
            duration: 30,
            contentPath: "css/34-css-variables.mdx",
          },
        ],
      },

      {
        slug: "css-interaction",
        title: "CSS Interaction",
        description:
          "Create interactive visual experiences with modern CSS.",

        lessons: [
          {
            slug: "pseudo-classes",
            title: "Pseudo-classes",
            description:
              "Style elements based on their state and position.",
            duration: 30,
            contentPath: "css/35-pseudo-classes.mdx",
          },
          {
            slug: "pseudo-elements",
            title: "Pseudo-elements",
            description:
              "Use pseudo-elements to create additional visual content.",
            duration: 25,
            contentPath: "css/36-pseudo-elements.mdx",
          },
          {
            slug: "transitions",
            title: "CSS Transitions",
            description:
              "Create smooth changes between CSS states.",
            duration: 25,
            contentPath: "css/37-transitions.mdx",
          },
          {
            slug: "transforms",
            title: "CSS Transforms",
            description:
              "Move, rotate, scale, and skew elements with transforms.",
            duration: 25,
            contentPath: "css/38-transforms.mdx",
          },
          {
            slug: "animations",
            title: "CSS Animations",
            description:
              "Create keyframe-based animations using modern CSS.",
            duration: 35,
            contentPath: "css/39-animations.mdx",
          },
        ],
      },

      {
        slug: "advanced-css",
        title: "Advanced CSS",
        description:
          "Understand the deeper mechanisms behind CSS.",

        lessons: [
          {
            slug: "specificity",
            title: "Specificity",
            description:
              "Understand how CSS determines which rules have priority.",
            duration: 30,
            contentPath: "css/40-specificity.mdx",
          },
          {
            slug: "cascade",
            title: "The CSS Cascade",
            description:
              "Understand cascade layers, origins, importance, specificity, and source order.",
            duration: 30,
            contentPath: "css/41-cascade.mdx",
          },
          {
            slug: "inheritance",
            title: "Inheritance",
            description:
              "Understand how CSS properties are inherited between elements.",
            duration: 20,
            contentPath: "css/42-inheritance.mdx",
          },
          {
            slug: "css-layers",
            title: "CSS Layers",
            description:
              "Organize CSS priority using cascade layers.",
            duration: 25,
            contentPath: "css/43-layers.mdx",
          },
          {
            slug: "css-nesting",
            title: "CSS Nesting",
            description:
              "Learn native CSS nesting and how to use it effectively.",
            duration: 25,
            contentPath: "css/44-nesting.mdx",
          },
          {
            slug: "logical-properties",
            title: "Logical Properties",
            description:
              "Build writing-mode-aware layouts using logical CSS properties.",
            duration: 25,
            contentPath: "css/45-logical-properties.mdx",
          },
          {
            slug: "css-functions",
            title: "CSS Functions",
            description:
              "Use calc, min, max, clamp, and other powerful CSS functions.",
            duration: 30,
            contentPath: "css/46-functions.mdx",
          },
          {
            slug: "advanced-selectors",
            title: "Advanced Selectors",
            description:
              "Master powerful selector patterns for complex interfaces.",
            duration: 35,
            contentPath: "css/47-advanced-selectors.mdx",
          },
        ],
      },

      {
        slug: "css-architecture",
        title: "CSS Architecture",
        description:
          "Learn how to organize and maintain CSS in production applications.",

        lessons: [
          {
            slug: "organizing-css",
            title: "Organizing CSS",
            description:
              "Learn practical strategies for structuring large stylesheets.",
            duration: 25,
            contentPath: "css/48-organizing-css.mdx",
          },
          {
            slug: "naming-conventions",
            title: "CSS Naming Conventions",
            description:
              "Use predictable naming systems for maintainable CSS.",
            duration: 25,
            contentPath: "css/49-naming-conventions.mdx",
          },
          {
            slug: "component-css",
            title: "Component CSS",
            description:
              "Design reusable styles for component-based applications.",
            duration: 30,
            contentPath: "css/50-component-css.mdx",
          },
          {
            slug: "utility-css",
            title: "Utility CSS",
            description:
              "Understand utility-based styling and when to use it.",
            duration: 25,
            contentPath: "css/51-utility-css.mdx",
          },
          {
            slug: "design-tokens",
            title: "Design Tokens",
            description:
              "Create scalable systems for colors, spacing, typography, and other design values.",
            duration: 30,
            contentPath: "css/52-design-tokens.mdx",
          },
          {
            slug: "production-css",
            title: "Production CSS",
            description:
              "Prepare CSS for maintainable, performant production applications.",
            duration: 30,
            contentPath: "css/53-production-css.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 03. JavaScript
  // ============================================================

  {
    slug: "javascript",
    title: "JavaScript",
    description:
      "Learn JavaScript from absolute beginner fundamentals to advanced language concepts, browser APIs, asynchronous programming, and production development.",
    level: "Beginner to Advanced",
    accent: "var(--accent-orange)",

    modules: [
      {
        slug: "javascript-fundamentals",
        title: "JavaScript Fundamentals",
        description:
          "Build a strong programming foundation with JavaScript.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to JavaScript",
            description:
              "Understand JavaScript, its role in web development, and how it runs.",
            duration: 20,
            contentPath: "javascript/01-introduction.mdx",
          },
          {
            slug: "variables",
            title: "Variables",
            description:
              "Learn let, const, variable naming, and assignment.",
            duration: 25,
            contentPath: "javascript/02-variables.mdx",
          },
          {
            slug: "data-types",
            title: "Data Types",
            description:
              "Understand primitive and reference data types in JavaScript.",
            duration: 30,
            contentPath: "javascript/03-data-types.mdx",
          },
          {
            slug: "operators",
            title: "Operators",
            description:
              "Learn arithmetic, comparison, logical, assignment, and other operators.",
            duration: 30,
            contentPath: "javascript/04-operators.mdx",
          },
          {
            slug: "conditions",
            title: "Conditions",
            description:
              "Use if, else, else if, and conditional expressions.",
            duration: 25,
            contentPath: "javascript/05-conditions.mdx",
          },
          {
            slug: "loops",
            title: "Loops",
            description:
              "Repeat operations using for, while, do-while, and related patterns.",
            duration: 30,
            contentPath: "javascript/06-loops.mdx",
          },
          {
            slug: "functions",
            title: "Functions",
            description:
              "Create reusable blocks of JavaScript logic.",
            duration: 35,
            contentPath: "javascript/07-functions.mdx",
          },
          {
            slug: "scope",
            title: "Scope",
            description:
              "Understand global, function, block, and lexical scope.",
            duration: 30,
            contentPath: "javascript/08-scope.mdx",
          },
          {
            slug: "arrays",
            title: "Arrays",
            description:
              "Store and manipulate collections of values.",
            duration: 35,
            contentPath: "javascript/09-arrays.mdx",
          },
          {
            slug: "objects",
            title: "Objects",
            description:
              "Work with structured data using JavaScript objects.",
            duration: 35,
            contentPath: "javascript/10-objects.mdx",
          },
          {
            slug: "strings",
            title: "Strings",
            description:
              "Manipulate and work with textual data.",
            duration: 25,
            contentPath: "javascript/11-strings.mdx",
          },
          {
            slug: "numbers",
            title: "Numbers",
            description:
              "Understand JavaScript numbers, arithmetic, and numeric utilities.",
            duration: 25,
            contentPath: "javascript/12-numbers.mdx",
          },
          {
            slug: "errors",
            title: "Errors and Debugging",
            description:
              "Understand JavaScript errors and basic debugging techniques.",
            duration: 30,
            contentPath: "javascript/13-errors.mdx",
          },
        ],
      },

      {
        slug: "modern-javascript",
        title: "Modern JavaScript",
        description:
          "Learn modern syntax and patterns used in current JavaScript applications.",

        lessons: [
          {
            slug: "template-literals",
            title: "Template Literals",
            description:
              "Build dynamic strings using template literals.",
            duration: 20,
            contentPath: "javascript/14-template-literals.mdx",
          },
          {
            slug: "destructuring",
            title: "Destructuring",
            description:
              "Extract values from arrays and objects using destructuring.",
            duration: 25,
            contentPath: "javascript/15-destructuring.mdx",
          },
          {
            slug: "spread-rest",
            title: "Spread and Rest",
            description:
              "Use spread and rest syntax with arrays, objects, and functions.",
            duration: 25,
            contentPath: "javascript/16-spread-rest.mdx",
          },
          {
            slug: "modules",
            title: "JavaScript Modules",
            description:
              "Organize JavaScript applications using import and export.",
            duration: 30,
            contentPath: "javascript/17-modules.mdx",
          },
          {
            slug: "optional-chaining",
            title: "Optional Chaining",
            description:
              "Safely access nested values using optional chaining.",
            duration: 15,
            contentPath: "javascript/18-optional-chaining.mdx",
          },
          {
            slug: "nullish-coalescing",
            title: "Nullish Coalescing",
            description:
              "Handle nullish values with the nullish coalescing operator.",
            duration: 15,
            contentPath: "javascript/19-nullish-coalescing.mdx",
          },
        ],
      },

      {
        slug: "javascript-dom",
        title: "DOM and Browser Development",
        description:
          "Use JavaScript to interact with webpages and browser features.",

        lessons: [
          {
            slug: "dom-introduction",
            title: "Introduction to the DOM",
            description:
              "Understand how JavaScript interacts with HTML documents.",
            duration: 30,
            contentPath: "javascript/20-dom-introduction.mdx",
          },
          {
            slug: "selecting-elements",
            title: "Selecting Elements",
            description:
              "Find HTML elements using DOM selection methods.",
            duration: 25,
            contentPath: "javascript/21-selecting-elements.mdx",
          },
          {
            slug: "changing-content",
            title: "Changing Content",
            description:
              "Modify text, HTML, attributes, and element properties.",
            duration: 25,
            contentPath: "javascript/22-changing-content.mdx",
          },
          {
            slug: "events",
            title: "Events",
            description:
              "Handle user interactions with JavaScript events.",
            duration: 35,
            contentPath: "javascript/23-events.mdx",
          },
          {
            slug: "forms",
            title: "JavaScript Forms",
            description:
              "Read, validate, and process form input with JavaScript.",
            duration: 30,
            contentPath: "javascript/24-forms.mdx",
          },
          {
            slug: "local-storage",
            title: "Local Storage",
            description:
              "Persist browser-side data using Web Storage.",
            duration: 25,
            contentPath: "javascript/25-local-storage.mdx",
          },
          {
            slug: "fetch",
            title: "Fetch API",
            description:
              "Make HTTP requests from browser JavaScript.",
            duration: 35,
            contentPath: "javascript/26-fetch.mdx",
          },
          {
            slug: "json",
            title: "JSON",
            description:
              "Read, create, parse, and serialize JSON data.",
            duration: 25,
            contentPath: "javascript/27-json.mdx",
          },
        ],
      },

      {
        slug: "async-javascript",
        title: "Asynchronous JavaScript",
        description:
          "Understand asynchronous programming and modern JavaScript concurrency.",

        lessons: [
          {
            slug: "callbacks",
            title: "Callbacks",
            description:
              "Understand callback-based asynchronous programming.",
            duration: 25,
            contentPath: "javascript/28-callbacks.mdx",
          },
          {
            slug: "promises",
            title: "Promises",
            description:
              "Work with promises and asynchronous results.",
            duration: 35,
            contentPath: "javascript/29-promises.mdx",
          },
          {
            slug: "async-await",
            title: "Async and Await",
            description:
              "Write readable asynchronous JavaScript using async and await.",
            duration: 30,
            contentPath: "javascript/30-async-await.mdx",
          },
          {
            slug: "async-error-handling",
            title: "Async Error Handling",
            description:
              "Handle errors correctly in asynchronous code.",
            duration: 25,
            contentPath: "javascript/31-async-errors.mdx",
          },
          {
            slug: "concurrent-operations",
            title: "Concurrent Operations",
            description:
              "Coordinate multiple asynchronous operations efficiently.",
            duration: 30,
            contentPath: "javascript/32-concurrency.mdx",
          },
        ],
      },

      {
        slug: "advanced-javascript",
        title: "Advanced JavaScript",
        description:
          "Understand the deeper mechanics of the JavaScript language.",

        lessons: [
          {
            slug: "closures",
            title: "Closures",
            description:
              "Understand lexical environments and closures.",
            duration: 35,
            contentPath: "javascript/33-closures.mdx",
          },
          {
            slug: "execution-context",
            title: "Execution Context",
            description:
              "Understand how JavaScript creates and manages execution contexts.",
            duration: 35,
            contentPath: "javascript/34-execution-context.mdx",
          },
          {
            slug: "hoisting",
            title: "Hoisting",
            description:
              "Understand how declarations behave before execution.",
            duration: 25,
            contentPath: "javascript/35-hoisting.mdx",
          },
          {
            slug: "this",
            title: "The this Keyword",
            description:
              "Understand how JavaScript determines the value of this.",
            duration: 35,
            contentPath: "javascript/36-this.mdx",
          },
          {
            slug: "prototypes",
            title: "Prototypes",
            description:
              "Understand prototype chains and JavaScript inheritance.",
            duration: 35,
            contentPath: "javascript/37-prototypes.mdx",
          },
          {
            slug: "classes",
            title: "Classes",
            description:
              "Use JavaScript classes and object-oriented patterns.",
            duration: 30,
            contentPath: "javascript/38-classes.mdx",
          },
          {
            slug: "event-loop",
            title: "Event Loop",
            description:
              "Understand the JavaScript event loop, tasks, and microtasks.",
            duration: 40,
            contentPath: "javascript/39-event-loop.mdx",
          },
          {
            slug: "memory",
            title: "JavaScript Memory",
            description:
              "Understand memory usage, references, and garbage collection.",
            duration: 30,
            contentPath: "javascript/40-memory.mdx",
          },
          {
            slug: "performance",
            title: "JavaScript Performance",
            description:
              "Write efficient JavaScript and identify common performance problems.",
            duration: 35,
            contentPath: "javascript/41-performance.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 04. TypeScript
  // ============================================================

  {
    slug: "typescript",
    title: "TypeScript",
    description:
      "Learn TypeScript from fundamentals to advanced type systems and production application development.",
    level: "Beginner to Advanced",
    accent: "var(--accent-violet)",

    modules: [
      {
        slug: "typescript-fundamentals",
        title: "TypeScript Fundamentals",
        description:
          "Learn the core type system and syntax of TypeScript.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to TypeScript",
            description:
              "Understand TypeScript and why it is used with JavaScript.",
            duration: 20,
            contentPath: "typescript/01-introduction.mdx",
          },
          {
            slug: "basic-types",
            title: "Basic Types",
            description:
              "Learn strings, numbers, booleans, arrays, objects, and other basic types.",
            duration: 30,
            contentPath: "typescript/02-basic-types.mdx",
          },
          {
            slug: "type-inference",
            title: "Type Inference",
            description:
              "Understand how TypeScript determines types automatically.",
            duration: 25,
            contentPath: "typescript/03-type-inference.mdx",
          },
          {
            slug: "functions",
            title: "Functions in TypeScript",
            description:
              "Add types to parameters, return values, and function patterns.",
            duration: 30,
            contentPath: "typescript/04-functions.mdx",
          },
          {
            slug: "objects",
            title: "Object Types",
            description:
              "Describe structured objects using TypeScript.",
            duration: 25,
            contentPath: "typescript/05-objects.mdx",
          },
          {
            slug: "arrays",
            title: "Typed Arrays",
            description:
              "Work with strongly typed arrays and collections.",
            duration: 20,
            contentPath: "typescript/06-arrays.mdx",
          },
          {
            slug: "unions",
            title: "Union Types",
            description:
              "Represent values that can have more than one type.",
            duration: 25,
            contentPath: "typescript/07-unions.mdx",
          },
          {
            slug: "intersections",
            title: "Intersection Types",
            description:
              "Combine multiple type definitions using intersections.",
            duration: 25,
            contentPath: "typescript/08-intersections.mdx",
          },
        ],
      },

      {
        slug: "advanced-typescript",
        title: "Advanced TypeScript",
        description:
          "Master advanced type modeling and type manipulation.",

        lessons: [
          {
            slug: "interfaces",
            title: "Interfaces",
            description:
              "Define reusable contracts for objects and classes.",
            duration: 30,
            contentPath: "typescript/09-interfaces.mdx",
          },
          {
            slug: "generics",
            title: "Generics",
            description:
              "Build reusable type-safe functions, classes, and components.",
            duration: 40,
            contentPath: "typescript/10-generics.mdx",
          },
          {
            slug: "utility-types",
            title: "Utility Types",
            description:
              "Use built-in TypeScript utility types effectively.",
            duration: 35,
            contentPath: "typescript/11-utility-types.mdx",
          },
          {
            slug: "type-guards",
            title: "Type Guards",
            description:
              "Narrow types safely at runtime.",
            duration: 30,
            contentPath: "typescript/12-type-guards.mdx",
          },
          {
            slug: "narrowing",
            title: "Type Narrowing",
            description:
              "Understand how TypeScript narrows types through code analysis.",
            duration: 30,
            contentPath: "typescript/13-narrowing.mdx",
          },
          {
            slug: "conditional-types",
            title: "Conditional Types",
            description:
              "Build types that depend on other types.",
            duration: 35,
            contentPath: "typescript/14-conditional-types.mdx",
          },
          {
            slug: "mapped-types",
            title: "Mapped Types",
            description:
              "Transform existing types programmatically.",
            duration: 35,
            contentPath: "typescript/15-mapped-types.mdx",
          },
          {
            slug: "type-manipulation",
            title: "Type Manipulation",
            description:
              "Master advanced TypeScript type transformations.",
            duration: 40,
            contentPath: "typescript/16-type-manipulation.mdx",
          },
        ],
      },

      {
        slug: "typescript-projects",
        title: "TypeScript in Projects",
        description:
          "Apply TypeScript to real frontend and backend applications.",

        lessons: [
          {
            slug: "typescript-javascript",
            title: "TypeScript with JavaScript",
            description:
              "Gradually introduce TypeScript into JavaScript projects.",
            duration: 30,
            contentPath: "typescript/17-typescript-javascript.mdx",
          },
          {
            slug: "typescript-react",
            title: "TypeScript with React",
            description:
              "Build strongly typed React components and applications.",
            duration: 40,
            contentPath: "typescript/18-typescript-react.mdx",
          },
          {
            slug: "typescript-node",
            title: "TypeScript with Node.js",
            description:
              "Use TypeScript to build server-side applications.",
            duration: 40,
            contentPath: "typescript/19-typescript-node.mdx",
          },
          {
            slug: "production-typescript",
            title: "Production TypeScript",
            description:
              "Organize and configure TypeScript for production projects.",
            duration: 40,
            contentPath: "typescript/20-production-typescript.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 05. Git and GitHub
  // ============================================================

  {
    slug: "git-github",
    title: "Git & GitHub",
    description:
      "Learn version control, collaboration, branching, pull requests, and professional Git workflows.",
    level: "Beginner to Advanced",
    accent: "var(--accent-orange)",

    modules: [
      {
        slug: "git-fundamentals",
        title: "Git Fundamentals",
        description:
          "Understand version control and the Git workflow.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to Git",
            description:
              "Understand version control and why developers use Git.",
            duration: 20,
            contentPath: "git/01-introduction.mdx",
          },
          {
            slug: "installation",
            title: "Installing Git",
            description:
              "Install and configure Git on your development machine.",
            duration: 15,
            contentPath: "git/02-installation.mdx",
          },
          {
            slug: "repositories",
            title: "Repositories",
            description:
              "Create and understand Git repositories.",
            duration: 20,
            contentPath: "git/03-repositories.mdx",
          },
          {
            slug: "commits",
            title: "Commits",
            description:
              "Track changes and create meaningful commits.",
            duration: 25,
            contentPath: "git/04-commits.mdx",
          },
          {
            slug: "branches",
            title: "Branches",
            description:
              "Create and work with Git branches.",
            duration: 25,
            contentPath: "git/05-branches.mdx",
          },
          {
            slug: "merging",
            title: "Merging",
            description:
              "Combine changes from different branches.",
            duration: 25,
            contentPath: "git/06-merging.mdx",
          },
          {
            slug: "conflicts",
            title: "Merge Conflicts",
            description:
              "Understand and resolve Git merge conflicts.",
            duration: 30,
            contentPath: "git/07-conflicts.mdx",
          },
        ],
      },

      {
        slug: "github",
        title: "GitHub",
        description:
          "Use GitHub for remote repositories and collaboration.",

        lessons: [
          {
            slug: "remote-repositories",
            title: "Remote Repositories",
            description:
              "Connect local Git repositories to remote repositories.",
            duration: 20,
            contentPath: "git/08-remotes.mdx",
          },
          {
            slug: "github-basics",
            title: "GitHub Basics",
            description:
              "Create and manage GitHub repositories.",
            duration: 25,
            contentPath: "git/09-github-basics.mdx",
          },
          {
            slug: "pull-requests",
            title: "Pull Requests",
            description:
              "Collaborate through pull requests and code review.",
            duration: 30,
            contentPath: "git/10-pull-requests.mdx",
          },
          {
            slug: "issues",
            title: "GitHub Issues",
            description:
              "Track tasks, bugs, and project discussions.",
            duration: 20,
            contentPath: "git/11-issues.mdx",
          },
          {
            slug: "tags-releases",
            title: "Tags and Releases",
            description:
              "Version projects and publish releases.",
            duration: 20,
            contentPath: "git/12-tags-releases.mdx",
          },
          {
            slug: "professional-workflow",
            title: "Professional Git Workflow",
            description:
              "Use Git effectively in professional development teams.",
            duration: 35,
            contentPath: "git/13-professional-workflow.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 06. UI / UX
  // ============================================================

  {
    slug: "ui-ux",
    title: "UI/UX & Web Design",
    description:
      "Learn practical UI/UX principles for designing usable, accessible, modern web interfaces.",
    level: "Beginner to Advanced",
    accent: "var(--accent-violet)",

    modules: [
      {
        slug: "design-fundamentals",
        title: "Design Fundamentals",
        description:
          "Understand the principles behind effective digital interfaces.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to UI/UX",
            description:
              "Understand user interface and user experience design.",
            duration: 20,
            contentPath: "ui-ux/01-introduction.mdx",
          },
          {
            slug: "visual-hierarchy",
            title: "Visual Hierarchy",
            description:
              "Guide user attention using visual hierarchy.",
            duration: 25,
            contentPath: "ui-ux/02-visual-hierarchy.mdx",
          },
          {
            slug: "color",
            title: "Color in UI Design",
            description:
              "Use color intentionally in digital interfaces.",
            duration: 25,
            contentPath: "ui-ux/03-color.mdx",
          },
          {
            slug: "typography",
            title: "Typography",
            description:
              "Create readable and effective typographic systems.",
            duration: 25,
            contentPath: "ui-ux/04-typography.mdx",
          },
          {
            slug: "spacing",
            title: "Spacing",
            description:
              "Use consistent spacing to create clean interfaces.",
            duration: 20,
            contentPath: "ui-ux/05-spacing.mdx",
          },
          {
            slug: "layout",
            title: "Layout Design",
            description:
              "Design effective page and component layouts.",
            duration: 30,
            contentPath: "ui-ux/06-layout.mdx",
          },
          {
            slug: "components",
            title: "UI Components",
            description:
              "Design reusable interface components.",
            duration: 30,
            contentPath: "ui-ux/07-components.mdx",
          },
        ],
      },

      {
        slug: "ux-design",
        title: "User Experience",
        description:
          "Understand how users interact with products and interfaces.",

        lessons: [
          {
            slug: "user-flows",
            title: "User Flows",
            description:
              "Map the steps users take to accomplish goals.",
            duration: 25,
            contentPath: "ui-ux/08-user-flows.mdx",
          },
          {
            slug: "wireframes",
            title: "Wireframes",
            description:
              "Create structural representations of interfaces.",
            duration: 30,
            contentPath: "ui-ux/09-wireframes.mdx",
          },
          {
            slug: "prototypes",
            title: "Prototypes",
            description:
              "Create interactive prototypes before development.",
            duration: 30,
            contentPath: "ui-ux/10-prototypes.mdx",
          },
          {
            slug: "forms",
            title: "Form UX",
            description:
              "Design forms that are easy and efficient to complete.",
            duration: 30,
            contentPath: "ui-ux/11-forms.mdx",
          },
          {
            slug: "navigation",
            title: "Navigation Design",
            description:
              "Design clear and predictable navigation systems.",
            duration: 30,
            contentPath: "ui-ux/12-navigation.mdx",
          },
          {
            slug: "design-systems",
            title: "Design Systems",
            description:
              "Create scalable design systems for products.",
            duration: 40,
            contentPath: "ui-ux/13-design-systems.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 07. Responsive Web Design
  // ============================================================

  {
    slug: "responsive-web-design",
    title: "Responsive Web Design",
    description:
      "Build websites and interfaces that work across phones, tablets, laptops, desktops, and large screens.",
    level: "Beginner to Advanced",
    accent: "var(--accent-orange)",

    modules: [
      {
        slug: "responsive-fundamentals",
        title: "Responsive Fundamentals",
        description:
          "Understand the principles of responsive interface design.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to Responsive Design",
            description:
              "Understand why responsive design is essential.",
            duration: 20,
            contentPath: "responsive/01-introduction.mdx",
          },
          {
            slug: "breakpoints",
            title: "Breakpoints",
            description:
              "Choose and apply effective responsive breakpoints.",
            duration: 25,
            contentPath: "responsive/02-breakpoints.mdx",
          },
          {
            slug: "fluid-layouts",
            title: "Fluid Layouts",
            description:
              "Build layouts that adapt naturally to available space.",
            duration: 30,
            contentPath: "responsive/03-fluid-layouts.mdx",
          },
          {
            slug: "responsive-components",
            title: "Responsive Components",
            description:
              "Design components that adapt to different contexts.",
            duration: 30,
            contentPath: "responsive/04-responsive-components.mdx",
          },
          {
            slug: "touch-interfaces",
            title: "Touch Interfaces",
            description:
              "Design interfaces for touch and small-screen interaction.",
            duration: 25,
            contentPath: "responsive/05-touch.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 08. Accessibility
  // ============================================================

  {
    slug: "accessibility",
    title: "Web Accessibility",
    description:
      "Learn how to build accessible websites that work for people with different abilities and assistive technologies.",
    level: "Beginner to Advanced",
    accent: "var(--accent-violet)",

    modules: [
      {
        slug: "accessibility-fundamentals",
        title: "Accessibility Fundamentals",
        description:
          "Build a strong foundation in accessible web development.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to Accessibility",
            description:
              "Understand web accessibility and why it matters.",
            duration: 20,
            contentPath: "accessibility/01-introduction.mdx",
          },
          {
            slug: "semantic-html",
            title: "Semantic HTML and Accessibility",
            description:
              "Use semantic HTML to improve accessibility.",
            duration: 25,
            contentPath: "accessibility/02-semantic-html.mdx",
          },
          {
            slug: "keyboard-navigation",
            title: "Keyboard Navigation",
            description:
              "Build interfaces that work without a mouse.",
            duration: 30,
            contentPath: "accessibility/03-keyboard.mdx",
          },
          {
            slug: "focus",
            title: "Focus Management",
            description:
              "Understand focus states and accessible focus management.",
            duration: 25,
            contentPath: "accessibility/04-focus.mdx",
          },
          {
            slug: "screen-readers",
            title: "Screen Readers",
            description:
              "Understand how assistive technologies interpret webpages.",
            duration: 30,
            contentPath: "accessibility/05-screen-readers.mdx",
          },
          {
            slug: "aria",
            title: "ARIA",
            description:
              "Use ARIA correctly when semantic HTML alone is insufficient.",
            duration: 35,
            contentPath: "accessibility/06-aria.mdx",
          },
          {
            slug: "accessible-forms",
            title: "Accessible Forms",
            description:
              "Create forms that are usable with assistive technologies.",
            duration: 30,
            contentPath: "accessibility/07-forms.mdx",
          },
          {
            slug: "color-contrast",
            title: "Color and Contrast",
            description:
              "Build readable interfaces with sufficient color contrast.",
            duration: 20,
            contentPath: "accessibility/08-color-contrast.mdx",
          },
          {
            slug: "wcag",
            title: "WCAG Fundamentals",
            description:
              "Understand the fundamental principles of WCAG.",
            duration: 35,
            contentPath: "accessibility/09-wcag.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 09. React
  // ============================================================

  {
    slug: "react",
    title: "React",
    description:
      "Learn React from components and JSX to state, hooks, forms, composition, and production application patterns.",
    level: "Beginner to Advanced",
    accent: "var(--accent-violet)",

    modules: [
      {
        slug: "react-fundamentals",
        title: "React Fundamentals",
        description:
          "Build the foundations required to create React applications.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to React",
            description:
              "Understand React, components, and declarative UI.",
            duration: 25,
            contentPath: "react/01-introduction.mdx",
          },
          {
            slug: "components",
            title: "Components",
            description:
              "Create reusable React components.",
            duration: 30,
            contentPath: "react/02-components.mdx",
          },
          {
            slug: "jsx",
            title: "JSX",
            description:
              "Write UI using JSX syntax.",
            duration: 30,
            contentPath: "react/03-jsx.mdx",
          },
          {
            slug: "props",
            title: "Props",
            description:
              "Pass data between React components.",
            duration: 25,
            contentPath: "react/04-props.mdx",
          },
          {
            slug: "state",
            title: "State",
            description:
              "Manage changing data using React state.",
            duration: 35,
            contentPath: "react/05-state.mdx",
          },
          {
            slug: "events",
            title: "Events",
            description:
              "Handle user interactions in React.",
            duration: 25,
            contentPath: "react/06-events.mdx",
          },
          {
            slug: "conditional-rendering",
            title: "Conditional Rendering",
            description:
              "Render UI based on application state.",
            duration: 25,
            contentPath: "react/07-conditional-rendering.mdx",
          },
          {
            slug: "lists",
            title: "Lists",
            description:
              "Render collections and understand React keys.",
            duration: 25,
            contentPath: "react/08-lists.mdx",
          },
          {
            slug: "forms",
            title: "Forms",
            description:
              "Build controlled and interactive forms in React.",
            duration: 35,
            contentPath: "react/09-forms.mdx",
          },
          {
            slug: "composition",
            title: "Component Composition",
            description:
              "Build flexible interfaces through composition.",
            duration: 30,
            contentPath: "react/10-composition.mdx",
          },
        ],
      },

      {
        slug: "react-hooks",
        title: "React Hooks",
        description:
          "Master React's built-in hooks and custom hooks.",

        lessons: [
          {
            slug: "use-state",
            title: "useState",
            description:
              "Manage component state using useState.",
            duration: 25,
            contentPath: "react/11-use-state.mdx",
          },
          {
            slug: "use-effect",
            title: "useEffect",
            description:
              "Synchronize components with external systems.",
            duration: 35,
            contentPath: "react/12-use-effect.mdx",
          },
          {
            slug: "use-ref",
            title: "useRef",
            description:
              "Work with refs and persistent mutable values.",
            duration: 25,
            contentPath: "react/13-use-ref.mdx",
          },
          {
            slug: "use-memo",
            title: "useMemo",
            description:
              "Understand memoization and derived values.",
            duration: 25,
            contentPath: "react/14-use-memo.mdx",
          },
          {
            slug: "use-callback",
            title: "useCallback",
            description:
              "Understand callback memoization and rendering behavior.",
            duration: 25,
            contentPath: "react/15-use-callback.mdx",
          },
          {
            slug: "context",
            title: "Context",
            description:
              "Share values through the React component tree.",
            duration: 30,
            contentPath: "react/16-context.mdx",
          },
          {
            slug: "reducers",
            title: "useReducer",
            description:
              "Manage more complex state transitions.",
            duration: 30,
            contentPath: "react/17-use-reducer.mdx",
          },
          {
            slug: "custom-hooks",
            title: "Custom Hooks",
            description:
              "Create reusable stateful React logic.",
            duration: 35,
            contentPath: "react/18-custom-hooks.mdx",
          },
        ],
      },

      {
        slug: "advanced-react",
        title: "Advanced React",
        description:
          "Learn advanced patterns, performance, and production React architecture.",

        lessons: [
          {
            slug: "rendering",
            title: "React Rendering",
            description:
              "Understand rendering and component updates.",
            duration: 35,
            contentPath: "react/19-rendering.mdx",
          },
          {
            slug: "performance",
            title: "React Performance",
            description:
              "Identify and solve common React performance problems.",
            duration: 35,
            contentPath: "react/20-performance.mdx",
          },
          {
            slug: "error-boundaries",
            title: "Error Boundaries",
            description:
              "Handle rendering errors gracefully.",
            duration: 25,
            contentPath: "react/21-error-boundaries.mdx",
          },
          {
            slug: "architecture",
            title: "React Architecture",
            description:
              "Structure scalable React applications.",
            duration: 40,
            contentPath: "react/22-architecture.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 10. Next.js
  // ============================================================

  {
    slug: "nextjs",
    title: "Next.js",
    description:
      "Learn modern Next.js application development using the App Router, Server Components, data fetching, APIs, caching, and production optimization.",
    level: "Beginner to Advanced",
    accent: "var(--accent-orange)",

    modules: [
      {
        slug: "nextjs-fundamentals",
        title: "Next.js Fundamentals",
        description:
          "Learn the foundations of modern Next.js.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to Next.js",
            description:
              "Understand Next.js and why it is used for modern web applications.",
            duration: 25,
            contentPath: "nextjs/01-introduction.mdx",
          },
          {
            slug: "project-structure",
            title: "Project Structure",
            description:
              "Understand the structure of a Next.js application.",
            duration: 25,
            contentPath: "nextjs/02-project-structure.mdx",
          },
          {
            slug: "app-router",
            title: "App Router",
            description:
              "Build applications using the Next.js App Router.",
            duration: 30,
            contentPath: "nextjs/03-app-router.mdx",
          },
          {
            slug: "routing",
            title: "Routing",
            description:
              "Create static, dynamic, and nested routes.",
            duration: 35,
            contentPath: "nextjs/04-routing.mdx",
          },
          {
            slug: "layouts",
            title: "Layouts",
            description:
              "Build shared layouts and nested application structures.",
            duration: 25,
            contentPath: "nextjs/05-layouts.mdx",
          },
          {
            slug: "server-components",
            title: "Server Components",
            description:
              "Understand React Server Components in Next.js.",
            duration: 35,
            contentPath: "nextjs/06-server-components.mdx",
          },
          {
            slug: "client-components",
            title: "Client Components",
            description:
              "Understand when and how to use Client Components.",
            duration: 30,
            contentPath: "nextjs/07-client-components.mdx",
          },
          {
            slug: "metadata",
            title: "Metadata",
            description:
              "Create page metadata and SEO information.",
            duration: 25,
            contentPath: "nextjs/08-metadata.mdx",
          },
        ],
      },

      {
        slug: "nextjs-data",
        title: "Data and APIs",
        description:
          "Fetch, process, cache, and expose application data.",

        lessons: [
          {
            slug: "data-fetching",
            title: "Data Fetching",
            description:
              "Fetch data in modern Next.js applications.",
            duration: 35,
            contentPath: "nextjs/09-data-fetching.mdx",
          },
          {
            slug: "loading",
            title: "Loading UI",
            description:
              "Build loading states using Next.js conventions.",
            duration: 25,
            contentPath: "nextjs/10-loading.mdx",
          },
          {
            slug: "error-handling",
            title: "Error Handling",
            description:
              "Handle route and application errors.",
            duration: 30,
            contentPath: "nextjs/11-errors.mdx",
          },
          {
            slug: "api-routes",
            title: "Route Handlers",
            description:
              "Build backend endpoints using Next.js Route Handlers.",
            duration: 35,
            contentPath: "nextjs/12-route-handlers.mdx",
          },
          {
            slug: "server-actions",
            title: "Server Actions",
            description:
              "Perform server-side mutations from modern React applications.",
            duration: 35,
            contentPath: "nextjs/13-server-actions.mdx",
          },
          {
            slug: "caching",
            title: "Caching",
            description:
              "Understand caching and revalidation in Next.js.",
            duration: 40,
            contentPath: "nextjs/14-caching.mdx",
          },
        ],
      },

      {
        slug: "nextjs-production",
        title: "Production Next.js",
        description:
          "Optimize and deploy production-ready Next.js applications.",

        lessons: [
          {
            slug: "authentication",
            title: "Authentication",
            description:
              "Implement authentication in Next.js applications.",
            duration: 40,
            contentPath: "nextjs/15-authentication.mdx",
          },
          {
            slug: "optimization",
            title: "Next.js Optimization",
            description:
              "Optimize images, fonts, scripts, and application performance.",
            duration: 40,
            contentPath: "nextjs/16-optimization.mdx",
          },
          {
            slug: "deployment",
            title: "Next.js Deployment",
            description:
              "Deploy Next.js applications to production.",
            duration: 30,
            contentPath: "nextjs/17-deployment.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 11. Node.js
  // ============================================================

  {
    slug: "nodejs",
    title: "Node.js",
    description:
      "Learn Node.js from fundamentals to production server development.",
    level: "Beginner to Advanced",
    accent: "var(--accent-mint)",

    modules: [
      {
        slug: "node-fundamentals",
        title: "Node.js Fundamentals",
        description:
          "Understand the Node.js runtime and core APIs.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to Node.js",
            description:
              "Understand Node.js and server-side JavaScript.",
            duration: 25,
            contentPath: "nodejs/01-introduction.mdx",
          },
          {
            slug: "npm",
            title: "npm",
            description:
              "Manage packages and projects with npm.",
            duration: 25,
            contentPath: "nodejs/02-npm.mdx",
          },
          {
            slug: "modules",
            title: "Node.js Modules",
            description:
              "Work with modules and package systems.",
            duration: 30,
            contentPath: "nodejs/03-modules.mdx",
          },
          {
            slug: "file-system",
            title: "File System",
            description:
              "Read and write files using Node.js.",
            duration: 30,
            contentPath: "nodejs/04-file-system.mdx",
          },
          {
            slug: "events",
            title: "Events",
            description:
              "Understand the Node.js event-driven model.",
            duration: 25,
            contentPath: "nodejs/05-events.mdx",
          },
          {
            slug: "streams",
            title: "Streams",
            description:
              "Process data efficiently using streams.",
            duration: 35,
            contentPath: "nodejs/06-streams.mdx",
          },
          {
            slug: "environment-variables",
            title: "Environment Variables",
            description:
              "Configure Node.js applications using environment variables.",
            duration: 20,
            contentPath: "nodejs/07-environment-variables.mdx",
          },
          {
            slug: "http-server",
            title: "HTTP Server",
            description:
              "Create HTTP servers using Node.js.",
            duration: 35,
            contentPath: "nodejs/08-http-server.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 12. Express.js
  // ============================================================

  {
    slug: "expressjs",
    title: "Express.js",
    description:
      "Build maintainable Node.js web servers and APIs using Express.js.",
    level: "Beginner to Advanced",
    accent: "var(--accent-orange)",

    modules: [
      {
        slug: "express-fundamentals",
        title: "Express Fundamentals",
        description:
          "Build your first Express applications.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to Express",
            description:
              "Understand Express and why it is used with Node.js.",
            duration: 20,
            contentPath: "express/01-introduction.mdx",
          },
          {
            slug: "routing",
            title: "Routing",
            description:
              "Create routes and organize HTTP endpoints.",
            duration: 30,
            contentPath: "express/02-routing.mdx",
          },
          {
            slug: "middleware",
            title: "Middleware",
            description:
              "Understand and create Express middleware.",
            duration: 35,
            contentPath: "express/03-middleware.mdx",
          },
          {
            slug: "controllers",
            title: "Controllers",
            description:
              "Separate application logic into maintainable controllers.",
            duration: 30,
            contentPath: "express/04-controllers.mdx",
          },
          {
            slug: "error-handling",
            title: "Error Handling",
            description:
              "Build consistent Express error handling.",
            duration: 30,
            contentPath: "express/05-errors.mdx",
          },
          {
            slug: "validation",
            title: "Validation",
            description:
              "Validate incoming API data.",
            duration: 30,
            contentPath: "express/06-validation.mdx",
          },
          {
            slug: "file-uploads",
            title: "File Uploads",
            description:
              "Handle file uploads safely in web applications.",
            duration: 35,
            contentPath: "express/07-file-uploads.mdx",
          },
          {
            slug: "production-express",
            title: "Production Express",
            description:
              "Structure and harden Express applications for production.",
            duration: 40,
            contentPath: "express/08-production.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 13. REST APIs
  // ============================================================

  {
    slug: "rest-apis",
    title: "REST APIs",
    description:
      "Learn how to design, build, test, document, secure, and version REST APIs.",
    level: "Beginner to Advanced",
    accent: "var(--accent-violet)",

    modules: [
      {
        slug: "api-fundamentals",
        title: "API Fundamentals",
        description:
          "Understand how web APIs work.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to APIs",
            description:
              "Understand APIs and how applications communicate.",
            duration: 20,
            contentPath: "apis/01-introduction.mdx",
          },
          {
            slug: "rest-principles",
            title: "REST Principles",
            description:
              "Understand the principles behind RESTful APIs.",
            duration: 30,
            contentPath: "apis/02-rest.mdx",
          },
          {
            slug: "http-methods",
            title: "HTTP Methods",
            description:
              "Understand GET, POST, PUT, PATCH, DELETE, and other methods.",
            duration: 25,
            contentPath: "apis/03-methods.mdx",
          },
          {
            slug: "status-codes",
            title: "HTTP Status Codes",
            description:
              "Use HTTP status codes correctly in APIs.",
            duration: 25,
            contentPath: "apis/04-status-codes.mdx",
          },
          {
            slug: "request-response",
            title: "Requests and Responses",
            description:
              "Understand headers, bodies, parameters, and responses.",
            duration: 30,
            contentPath: "apis/05-request-response.mdx",
          },
          {
            slug: "validation",
            title: "API Validation",
            description:
              "Validate API requests and return useful errors.",
            duration: 30,
            contentPath: "apis/06-validation.mdx",
          },
          {
            slug: "pagination",
            title: "Pagination",
            description:
              "Design efficient paginated API responses.",
            duration: 25,
            contentPath: "apis/07-pagination.mdx",
          },
          {
            slug: "filtering-sorting",
            title: "Filtering and Sorting",
            description:
              "Build flexible APIs using filtering and sorting.",
            duration: 25,
            contentPath: "apis/08-filtering-sorting.mdx",
          },
          {
            slug: "api-errors",
            title: "API Error Design",
            description:
              "Design predictable and useful API errors.",
            duration: 25,
            contentPath: "apis/09-errors.mdx",
          },
          {
            slug: "documentation",
            title: "API Documentation",
            description:
              "Document APIs so other developers can use them effectively.",
            duration: 30,
            contentPath: "apis/10-documentation.mdx",
          },
          {
            slug: "versioning",
            title: "API Versioning",
            description:
              "Version APIs safely as applications evolve.",
            duration: 25,
            contentPath: "apis/11-versioning.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 14. Databases
  // ============================================================

  {
    slug: "databases",
    title: "Databases",
    description:
      "Understand database fundamentals, relational databases, data modeling, queries, indexes, transactions, and NoSQL.",
    level: "Beginner to Advanced",
    accent: "var(--accent-orange)",

    modules: [
      {
        slug: "database-fundamentals",
        title: "Database Fundamentals",
        description:
          "Build a strong foundation in database concepts.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to Databases",
            description:
              "Understand why applications use databases.",
            duration: 20,
            contentPath: "databases/01-introduction.mdx",
          },
          {
            slug: "relational-databases",
            title: "Relational Databases",
            description:
              "Understand tables, rows, columns, and relationships.",
            duration: 25,
            contentPath: "databases/02-relational.mdx",
          },
          {
            slug: "database-design",
            title: "Database Design",
            description:
              "Design reliable database structures.",
            duration: 30,
            contentPath: "databases/03-design.mdx",
          },
          {
            slug: "relationships",
            title: "Database Relationships",
            description:
              "Understand one-to-one, one-to-many, and many-to-many relationships.",
            duration: 30,
            contentPath: "databases/04-relationships.mdx",
          },
          {
            slug: "normalization",
            title: "Normalization",
            description:
              "Reduce unnecessary duplication using normalization.",
            duration: 30,
            contentPath: "databases/05-normalization.mdx",
          },
          {
            slug: "indexes",
            title: "Database Indexes",
            description:
              "Understand indexes and their effect on query performance.",
            duration: 35,
            contentPath: "databases/06-indexes.mdx",
          },
          {
            slug: "transactions",
            title: "Transactions",
            description:
              "Understand reliable multi-step database operations.",
            duration: 35,
            contentPath: "databases/07-transactions.mdx",
          },
        ],
      },

      {
        slug: "sql",
        title: "SQL",
        description:
          "Learn SQL for querying and manipulating relational data.",

        lessons: [
          {
            slug: "sql-introduction",
            title: "Introduction to SQL",
            description:
              "Understand SQL and relational data queries.",
            duration: 20,
            contentPath: "databases/08-sql-introduction.mdx",
          },
          {
            slug: "select",
            title: "SELECT",
            description:
              "Retrieve data using SELECT queries.",
            duration: 25,
            contentPath: "databases/09-select.mdx",
          },
          {
            slug: "insert-update-delete",
            title: "INSERT, UPDATE, DELETE",
            description:
              "Modify relational database data.",
            duration: 30,
            contentPath: "databases/10-crud.mdx",
          },
          {
            slug: "where",
            title: "WHERE and Conditions",
            description:
              "Filter database results using conditions.",
            duration: 25,
            contentPath: "databases/11-where.mdx",
          },
          {
            slug: "joins",
            title: "SQL Joins",
            description:
              "Combine related data using SQL joins.",
            duration: 40,
            contentPath: "databases/12-joins.mdx",
          },
          {
            slug: "group-by",
            title: "GROUP BY and Aggregation",
            description:
              "Summarize and aggregate relational data.",
            duration: 30,
            contentPath: "databases/13-group-by.mdx",
          },
          {
            slug: "subqueries",
            title: "Subqueries",
            description:
              "Use queries inside other queries.",
            duration: 30,
            contentPath: "databases/14-subqueries.mdx",
          },
        ],
      },

      {
        slug: "mysql",
        title: "MySQL",
        description:
          "Build real applications using MySQL.",

        lessons: [
          {
            slug: "mysql-introduction",
            title: "Introduction to MySQL",
            description:
              "Install and understand MySQL.",
            duration: 20,
            contentPath: "databases/15-mysql-introduction.mdx",
          },
          {
            slug: "mysql-databases",
            title: "Databases and Tables",
            description:
              "Create and manage MySQL databases and tables.",
            duration: 30,
            contentPath: "databases/16-mysql-tables.mdx",
          },
          {
            slug: "mysql-crud",
            title: "MySQL CRUD",
            description:
              "Perform CRUD operations using MySQL.",
            duration: 35,
            contentPath: "databases/17-mysql-crud.mdx",
          },
          {
            slug: "mysql-node",
            title: "MySQL with Node.js",
            description:
              "Connect Node.js applications to MySQL.",
            duration: 40,
            contentPath: "databases/18-mysql-node.mdx",
          },
          {
            slug: "mysql-production",
            title: "Production MySQL",
            description:
              "Use MySQL safely and efficiently in production applications.",
            duration: 40,
            contentPath: "databases/19-mysql-production.mdx",
          },
        ],
      },

      {
        slug: "mongodb",
        title: "MongoDB",
        description:
          "Learn document databases and MongoDB application development.",

        lessons: [
          {
            slug: "mongodb-introduction",
            title: "Introduction to MongoDB",
            description:
              "Understand NoSQL and document databases.",
            duration: 25,
            contentPath: "databases/20-mongodb-introduction.mdx",
          },
          {
            slug: "documents-collections",
            title: "Documents and Collections",
            description:
              "Understand MongoDB's document model.",
            duration: 25,
            contentPath: "databases/21-mongodb-documents.mdx",
          },
          {
            slug: "mongodb-crud",
            title: "MongoDB CRUD",
            description:
              "Create, read, update, and delete MongoDB documents.",
            duration: 35,
            contentPath: "databases/22-mongodb-crud.mdx",
          },
          {
            slug: "mongodb-queries",
            title: "MongoDB Queries",
            description:
              "Query and filter MongoDB data.",
            duration: 30,
            contentPath: "databases/23-mongodb-queries.mdx",
          },
          {
            slug: "aggregation",
            title: "MongoDB Aggregation",
            description:
              "Process data using aggregation pipelines.",
            duration: 40,
            contentPath: "databases/24-mongodb-aggregation.mdx",
          },
          {
            slug: "mongodb-indexes",
            title: "MongoDB Indexes",
            description:
              "Improve MongoDB query performance with indexes.",
            duration: 30,
            contentPath: "databases/25-mongodb-indexes.mdx",
          },
          {
            slug: "mongodb-node",
            title: "MongoDB with Node.js",
            description:
              "Build Node.js applications backed by MongoDB.",
            duration: 40,
            contentPath: "databases/26-mongodb-node.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 15. Authentication and Authorization
  // ============================================================

  {
    slug: "authentication",
    title: "Authentication & Authorization",
    description:
      "Understand authentication, authorization, sessions, cookies, tokens, roles, and secure user access.",
    level: "Beginner to Advanced",
    accent: "var(--accent-coral)",

    modules: [
      {
        slug: "authentication-fundamentals",
        title: "Authentication Fundamentals",
        description:
          "Understand how applications identify users.",

        lessons: [
          {
            slug: "introduction",
            title: "Authentication Fundamentals",
            description:
              "Understand authentication and authorization.",
            duration: 25,
            contentPath: "authentication/01-introduction.mdx",
          },
          {
            slug: "passwords",
            title: "Password Security",
            description:
              "Understand secure password storage and verification.",
            duration: 30,
            contentPath: "authentication/02-passwords.mdx",
          },
          {
            slug: "sessions",
            title: "Sessions",
            description:
              "Understand session-based authentication.",
            duration: 30,
            contentPath: "authentication/03-sessions.mdx",
          },
          {
            slug: "cookies",
            title: "Authentication Cookies",
            description:
              "Understand cookies used for authentication.",
            duration: 25,
            contentPath: "authentication/04-cookies.mdx",
          },
          {
            slug: "jwt",
            title: "JWT Authentication",
            description:
              "Understand JSON Web Tokens and token-based authentication.",
            duration: 35,
            contentPath: "authentication/05-jwt.mdx",
          },
          {
            slug: "authorization",
            title: "Authorization",
            description:
              "Control access to application resources.",
            duration: 30,
            contentPath: "authentication/06-authorization.mdx",
          },
          {
            slug: "roles",
            title: "Role-Based Access",
            description:
              "Implement role-based access control.",
            duration: 30,
            contentPath: "authentication/07-roles.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 16. Full-Stack Development
  // ============================================================

  {
    slug: "full-stack",
    title: "Full-Stack Development",
    description:
      "Bring frontend, backend, APIs, databases, authentication, and deployment together into complete applications.",
    level: "Beginner to Advanced",
    accent: "var(--accent-orange)",

    modules: [
      {
        slug: "full-stack-fundamentals",
        title: "Full-Stack Fundamentals",
        description:
          "Understand how complete web applications are assembled.",

        lessons: [
          {
            slug: "architecture",
            title: "Full-Stack Architecture",
            description:
              "Understand how frontend, backend, APIs, and databases connect.",
            duration: 35,
            contentPath: "full-stack/01-architecture.mdx",
          },
          {
            slug: "api-integration",
            title: "Frontend and API Integration",
            description:
              "Connect frontend applications to backend APIs.",
            duration: 35,
            contentPath: "full-stack/02-api-integration.mdx",
          },
          {
            slug: "database-integration",
            title: "Database Integration",
            description:
              "Connect backend applications to databases.",
            duration: 40,
            contentPath: "full-stack/03-database-integration.mdx",
          },
          {
            slug: "authentication",
            title: "Full-Stack Authentication",
            description:
              "Build authentication across frontend and backend.",
            duration: 45,
            contentPath: "full-stack/04-authentication.mdx",
          },
          {
            slug: "file-uploads",
            title: "File Uploads",
            description:
              "Build secure file upload workflows.",
            duration: 35,
            contentPath: "full-stack/05-file-uploads.mdx",
          },
          {
            slug: "notifications",
            title: "Notifications",
            description:
              "Build application notification systems.",
            duration: 35,
            contentPath: "full-stack/06-notifications.mdx",
          },
          {
            slug: "admin-dashboards",
            title: "Admin Dashboards",
            description:
              "Build authenticated administrative interfaces.",
            duration: 45,
            contentPath: "full-stack/07-admin-dashboards.mdx",
          },
          {
            slug: "role-based-access",
            title: "Role-Based Applications",
            description:
              "Build applications with multiple user roles and permissions.",
            duration: 45,
            contentPath: "full-stack/08-role-based-access.mdx",
          },
        ],
      },

      {
        slug: "production-applications",
        title: "Production Applications",
        description:
          "Learn the features and architecture needed by real applications.",

        lessons: [
          {
            slug: "search",
            title: "Search",
            description:
              "Build efficient search functionality.",
            duration: 40,
            contentPath: "full-stack/09-search.mdx",
          },
          {
            slug: "payments",
            title: "Payments",
            description:
              "Understand payment integration architecture.",
            duration: 45,
            contentPath: "full-stack/10-payments.mdx",
          },
          {
            slug: "email",
            title: "Email Systems",
            description:
              "Build transactional email workflows.",
            duration: 35,
            contentPath: "full-stack/11-email.mdx",
          },
          {
            slug: "production-architecture",
            title: "Production Architecture",
            description:
              "Design complete applications for production environments.",
            duration: 50,
            contentPath: "full-stack/12-production-architecture.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 17. Testing
  // ============================================================

  {
    slug: "testing",
    title: "Testing",
    description:
      "Learn unit, integration, API, component, and end-to-end testing for modern web applications.",
    level: "Intermediate to Advanced",
    accent: "var(--accent-mint)",

    modules: [
      {
        slug: "testing-fundamentals",
        title: "Testing Fundamentals",
        description:
          "Understand why and how applications are tested.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to Testing",
            description:
              "Understand software testing and its role in development.",
            duration: 25,
            contentPath: "testing/01-introduction.mdx",
          },
          {
            slug: "unit-testing",
            title: "Unit Testing",
            description:
              "Test individual functions and units of application logic.",
            duration: 35,
            contentPath: "testing/02-unit-testing.mdx",
          },
          {
            slug: "integration-testing",
            title: "Integration Testing",
            description:
              "Test interactions between application components.",
            duration: 35,
            contentPath: "testing/03-integration-testing.mdx",
          },
          {
            slug: "api-testing",
            title: "API Testing",
            description:
              "Test backend endpoints and API behavior.",
            duration: 35,
            contentPath: "testing/04-api-testing.mdx",
          },
          {
            slug: "end-to-end",
            title: "End-to-End Testing",
            description:
              "Test complete user workflows.",
            duration: 40,
            contentPath: "testing/05-e2e.mdx",
          },
          {
            slug: "react-testing",
            title: "React Testing",
            description:
              "Test React components and interactions.",
            duration: 35,
            contentPath: "testing/06-react-testing.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 18. Web Security
  // ============================================================

  {
    slug: "web-security",
    title: "Web Security",
    description:
      "Learn the major security principles and vulnerabilities involved in modern web application development.",
    level: "Intermediate to Advanced",
    accent: "var(--accent-coral)",

    modules: [
      {
        slug: "web-security-fundamentals",
        title: "Web Security Fundamentals",
        description:
          "Understand common web security risks and defenses.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to Web Security",
            description:
              "Understand why web application security matters.",
            duration: 25,
            contentPath: "security/01-introduction.mdx",
          },
          {
            slug: "https",
            title: "HTTPS",
            description:
              "Understand encryption and secure communication.",
            duration: 25,
            contentPath: "security/02-https.mdx",
          },
          {
            slug: "xss",
            title: "Cross-Site Scripting",
            description:
              "Understand XSS attacks and defenses.",
            duration: 35,
            contentPath: "security/03-xss.mdx",
          },
          {
            slug: "sql-injection",
            title: "SQL Injection",
            description:
              "Understand SQL injection and parameterized queries.",
            duration: 35,
            contentPath: "security/04-sql-injection.mdx",
          },
          {
            slug: "csrf",
            title: "CSRF",
            description:
              "Understand cross-site request forgery and defenses.",
            duration: 30,
            contentPath: "security/05-csrf.mdx",
          },
          {
            slug: "cors",
            title: "CORS",
            description:
              "Understand cross-origin requests and CORS configuration.",
            duration: 30,
            contentPath: "security/06-cors.mdx",
          },
          {
            slug: "rate-limiting",
            title: "Rate Limiting",
            description:
              "Protect applications from abusive request patterns.",
            duration: 25,
            contentPath: "security/07-rate-limiting.mdx",
          },
          {
            slug: "input-validation",
            title: "Input Validation",
            description:
              "Validate and sanitize untrusted application input.",
            duration: 30,
            contentPath: "security/08-input-validation.mdx",
          },
          {
            slug: "secure-deployment",
            title: "Secure Deployment",
            description:
              "Apply security principles during production deployment.",
            duration: 35,
            contentPath: "security/09-secure-deployment.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 19. Performance
  // ============================================================

  {
    slug: "performance",
    title: "Web Performance",
    description:
      "Learn how to measure, diagnose, and improve frontend and full-stack web application performance.",
    level: "Intermediate to Advanced",
    accent: "var(--accent-mint)",

    modules: [
      {
        slug: "performance-fundamentals",
        title: "Performance Fundamentals",
        description:
          "Understand the foundations of web performance.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to Web Performance",
            description:
              "Understand why performance matters.",
            duration: 20,
            contentPath: "performance/01-introduction.mdx",
          },
          {
            slug: "loading-performance",
            title: "Loading Performance",
            description:
              "Understand the factors that affect page loading.",
            duration: 30,
            contentPath: "performance/02-loading.mdx",
          },
          {
            slug: "images",
            title: "Image Optimization",
            description:
              "Optimize images for performance and quality.",
            duration: 30,
            contentPath: "performance/03-images.mdx",
          },
          {
            slug: "fonts",
            title: "Font Performance",
            description:
              "Load fonts efficiently and avoid unnecessary layout shifts.",
            duration: 25,
            contentPath: "performance/04-fonts.mdx",
          },
          {
            slug: "javascript",
            title: "JavaScript Performance",
            description:
              "Reduce JavaScript costs and improve execution performance.",
            duration: 35,
            contentPath: "performance/05-javascript.mdx",
          },
          {
            slug: "caching",
            title: "Web Caching",
            description:
              "Use caching effectively to improve application performance.",
            duration: 35,
            contentPath: "performance/06-caching.mdx",
          },
          {
            slug: "code-splitting",
            title: "Code Splitting",
            description:
              "Load only the JavaScript required by each part of an application.",
            duration: 30,
            contentPath: "performance/07-code-splitting.mdx",
          },
          {
            slug: "core-web-vitals",
            title: "Core Web Vitals",
            description:
              "Understand the key metrics used to evaluate web experience.",
            duration: 35,
            contentPath: "performance/08-core-web-vitals.mdx",
          },
          {
            slug: "performance-auditing",
            title: "Performance Auditing",
            description:
              "Measure and diagnose real-world performance problems.",
            duration: 35,
            contentPath: "performance/09-auditing.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 20. DevOps
  // ============================================================

  {
    slug: "devops",
    title: "DevOps",
    description:
      "Learn servers, Linux, SSH, reverse proxies, monitoring, deployment infrastructure, and DevOps fundamentals.",
    level: "Intermediate to Advanced",
    accent: "var(--accent-violet)",

    modules: [
      {
        slug: "devops-fundamentals",
        title: "DevOps Fundamentals",
        description:
          "Understand the fundamentals of modern application operations.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to DevOps",
            description:
              "Understand DevOps culture, workflows, and responsibilities.",
            duration: 25,
            contentPath: "devops/01-introduction.mdx",
          },
          {
            slug: "linux",
            title: "Linux Fundamentals",
            description:
              "Learn essential Linux concepts for developers.",
            duration: 35,
            contentPath: "devops/02-linux.mdx",
          },
          {
            slug: "servers",
            title: "Servers",
            description:
              "Understand servers and application hosting.",
            duration: 25,
            contentPath: "devops/03-servers.mdx",
          },
          {
            slug: "ssh",
            title: "SSH",
            description:
              "Connect securely to remote servers using SSH.",
            duration: 25,
            contentPath: "devops/04-ssh.mdx",
          },
          {
            slug: "environment-variables",
            title: "Production Configuration",
            description:
              "Manage configuration and secrets safely.",
            duration: 25,
            contentPath: "devops/05-environment-variables.mdx",
          },
          {
            slug: "nginx",
            title: "Nginx",
            description:
              "Use Nginx as a web server and reverse proxy.",
            duration: 35,
            contentPath: "devops/06-nginx.mdx",
          },
          {
            slug: "ssl",
            title: "SSL and HTTPS",
            description:
              "Configure secure HTTPS connections.",
            duration: 30,
            contentPath: "devops/07-ssl.mdx",
          },
          {
            slug: "monitoring",
            title: "Monitoring",
            description:
              "Monitor applications and servers in production.",
            duration: 30,
            contentPath: "devops/08-monitoring.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 21. Deployment
  // ============================================================

  {
    slug: "deployment",
    title: "Deployment & Hosting",
    description:
      "Learn how to deploy modern web applications from development to production.",
    level: "Intermediate to Advanced",
    accent: "var(--accent-orange)",

    modules: [
      {
        slug: "deployment-fundamentals",
        title: "Deployment Fundamentals",
        description:
          "Understand how applications move from development to production.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to Deployment",
            description:
              "Understand deployment and hosting concepts.",
            duration: 20,
            contentPath: "deployment/01-introduction.mdx",
          },
          {
            slug: "static-hosting",
            title: "Static Hosting",
            description:
              "Deploy static HTML, CSS, and JavaScript websites.",
            duration: 25,
            contentPath: "deployment/02-static-hosting.mdx",
          },
          {
            slug: "firebase",
            title: "Firebase Hosting",
            description:
              "Deploy frontend projects using Firebase Hosting.",
            duration: 30,
            contentPath: "deployment/03-firebase.mdx",
          },
          {
            slug: "vercel",
            title: "Vercel",
            description:
              "Deploy modern frontend and Next.js applications.",
            duration: 30,
            contentPath: "deployment/04-vercel.mdx",
          },
          {
            slug: "vps",
            title: "VPS Deployment",
            description:
              "Deploy applications to a virtual private server.",
            duration: 40,
            contentPath: "deployment/05-vps.mdx",
          },
          {
            slug: "domain",
            title: "Domains",
            description:
              "Connect custom domains to deployed applications.",
            duration: 25,
            contentPath: "deployment/06-domains.mdx",
          },
          {
            slug: "dns",
            title: "DNS",
            description:
              "Understand DNS records and domain routing.",
            duration: 30,
            contentPath: "deployment/07-dns.mdx",
          },
          {
            slug: "production-deployment",
            title: "Production Deployment",
            description:
              "Deploy and verify complete production applications.",
            duration: 45,
            contentPath: "deployment/08-production.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 22. Docker
  // ============================================================

  {
    slug: "docker",
    title: "Docker",
    description:
      "Learn containers, images, Dockerfiles, Compose, networking, storage, and production container workflows.",
    level: "Intermediate to Advanced",
    accent: "var(--accent-violet)",

    modules: [
      {
        slug: "docker-fundamentals",
        title: "Docker Fundamentals",
        description:
          "Understand containerization and Docker.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to Docker",
            description:
              "Understand containers and why Docker is used.",
            duration: 25,
            contentPath: "docker/01-introduction.mdx",
          },
          {
            slug: "images",
            title: "Docker Images",
            description:
              "Understand and manage Docker images.",
            duration: 30,
            contentPath: "docker/02-images.mdx",
          },
          {
            slug: "containers",
            title: "Docker Containers",
            description:
              "Create and manage containers.",
            duration: 30,
            contentPath: "docker/03-containers.mdx",
          },
          {
            slug: "dockerfile",
            title: "Dockerfile",
            description:
              "Build custom Docker images using Dockerfiles.",
            duration: 35,
            contentPath: "docker/04-dockerfile.mdx",
          },
          {
            slug: "compose",
            title: "Docker Compose",
            description:
              "Run multi-container applications with Docker Compose.",
            duration: 40,
            contentPath: "docker/05-compose.mdx",
          },
          {
            slug: "volumes",
            title: "Docker Volumes",
            description:
              "Persist application data using Docker volumes.",
            duration: 25,
            contentPath: "docker/06-volumes.mdx",
          },
          {
            slug: "networks",
            title: "Docker Networks",
            description:
              "Connect containers using Docker networking.",
            duration: 30,
            contentPath: "docker/07-networks.mdx",
          },
          {
            slug: "production",
            title: "Production Docker",
            description:
              "Build efficient and secure production containers.",
            duration: 40,
            contentPath: "docker/08-production.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 23. CI/CD
  // ============================================================

  {
    slug: "ci-cd",
    title: "CI/CD",
    description:
      "Learn continuous integration, automated testing, build pipelines, and continuous deployment.",
    level: "Intermediate to Advanced",
    accent: "var(--accent-mint)",

    modules: [
      {
        slug: "cicd-fundamentals",
        title: "CI/CD Fundamentals",
        description:
          "Understand automated software delivery.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to CI/CD",
            description:
              "Understand continuous integration and continuous delivery.",
            duration: 25,
            contentPath: "ci-cd/01-introduction.mdx",
          },
          {
            slug: "github-actions",
            title: "GitHub Actions",
            description:
              "Create automated workflows using GitHub Actions.",
            duration: 35,
            contentPath: "ci-cd/02-github-actions.mdx",
          },
          {
            slug: "automated-testing",
            title: "Automated Testing",
            description:
              "Run tests automatically in CI pipelines.",
            duration: 30,
            contentPath: "ci-cd/03-testing.mdx",
          },
          {
            slug: "build-pipelines",
            title: "Build Pipelines",
            description:
              "Create reliable automated build pipelines.",
            duration: 30,
            contentPath: "ci-cd/04-build-pipelines.mdx",
          },
          {
            slug: "deployment-pipelines",
            title: "Deployment Pipelines",
            description:
              "Automate application deployment.",
            duration: 35,
            contentPath: "ci-cd/05-deployment-pipelines.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 24. Cloud Fundamentals
  // ============================================================

  {
    slug: "cloud",
    title: "Cloud Fundamentals",
    description:
      "Understand the core concepts behind modern cloud infrastructure and application hosting.",
    level: "Intermediate to Advanced",
    accent: "var(--accent-violet)",

    modules: [
      {
        slug: "cloud-fundamentals",
        title: "Cloud Fundamentals",
        description:
          "Understand the building blocks of cloud computing.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to Cloud Computing",
            description:
              "Understand cloud computing and common service models.",
            duration: 25,
            contentPath: "cloud/01-introduction.mdx",
          },
          {
            slug: "compute",
            title: "Cloud Compute",
            description:
              "Understand virtual machines, containers, and serverless compute.",
            duration: 30,
            contentPath: "cloud/02-compute.mdx",
          },
          {
            slug: "storage",
            title: "Cloud Storage",
            description:
              "Understand object, block, and file storage.",
            duration: 25,
            contentPath: "cloud/03-storage.mdx",
          },
          {
            slug: "cloud-databases",
            title: "Cloud Databases",
            description:
              "Understand managed database services.",
            duration: 30,
            contentPath: "cloud/04-databases.mdx",
          },
          {
            slug: "cloud-networking",
            title: "Cloud Networking",
            description:
              "Understand networking concepts in cloud environments.",
            duration: 35,
            contentPath: "cloud/05-networking.mdx",
          },
          {
            slug: "iam",
            title: "Cloud IAM",
            description:
              "Understand identity and access management.",
            duration: 30,
            contentPath: "cloud/06-iam.mdx",
          },
          {
            slug: "monitoring",
            title: "Cloud Monitoring",
            description:
              "Monitor cloud applications and infrastructure.",
            duration: 30,
            contentPath: "cloud/07-monitoring.mdx",
          },
          {
            slug: "cloud-architecture",
            title: "Cloud Architecture",
            description:
              "Combine cloud services into reliable application architectures.",
            duration: 40,
            contentPath: "cloud/08-architecture.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 25. System Design
  // ============================================================

  {
    slug: "system-design",
    title: "System Design",
    description:
      "Learn how to design scalable, reliable, maintainable, and distributed software systems.",
    level: "Advanced",
    accent: "var(--accent-coral)",

    modules: [
      {
        slug: "system-design-fundamentals",
        title: "System Design Fundamentals",
        description:
          "Build the foundation required for designing large systems.",

        lessons: [
          {
            slug: "introduction",
            title: "Introduction to System Design",
            description:
              "Understand system design and architectural thinking.",
            duration: 30,
            contentPath: "system-design/01-introduction.mdx",
          },
          {
            slug: "requirements",
            title: "Requirements",
            description:
              "Translate product requirements into system requirements.",
            duration: 30,
            contentPath: "system-design/02-requirements.mdx",
          },
          {
            slug: "scalability",
            title: "Scalability",
            description:
              "Understand horizontal and vertical scaling.",
            duration: 35,
            contentPath: "system-design/03-scalability.mdx",
          },
          {
            slug: "load-balancing",
            title: "Load Balancing",
            description:
              "Distribute traffic across application instances.",
            duration: 30,
            contentPath: "system-design/04-load-balancing.mdx",
          },
          {
            slug: "caching",
            title: "Caching Systems",
            description:
              "Use caching to improve performance and scalability.",
            duration: 35,
            contentPath: "system-design/05-caching.mdx",
          },
          {
            slug: "queues",
            title: "Queues",
            description:
              "Use asynchronous queues to decouple system components.",
            duration: 35,
            contentPath: "system-design/06-queues.mdx",
          },
          {
            slug: "distributed-systems",
            title: "Distributed Systems",
            description:
              "Understand the challenges of distributed applications.",
            duration: 45,
            contentPath: "system-design/07-distributed-systems.mdx",
          },
          {
            slug: "availability",
            title: "Availability and Reliability",
            description:
              "Design systems that remain available and resilient.",
            duration: 35,
            contentPath: "system-design/08-availability.mdx",
          },
          {
            slug: "system-design-projects",
            title: "System Design Projects",
            description:
              "Apply system design principles to realistic applications.",
            duration: 60,
            contentPath: "system-design/09-projects.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 26. Advanced Full-Stack Engineering
  // ============================================================

  {
    slug: "advanced-full-stack",
    title: "Advanced Full-Stack Engineering",
    description:
      "Master architecture, scalability, design patterns, distributed systems, observability, and production engineering.",
    level: "Advanced",
    accent: "var(--accent-violet)",

    modules: [
      {
        slug: "application-architecture",
        title: "Application Architecture",
        description:
          "Design maintainable and scalable applications.",

        lessons: [
          {
            slug: "architecture",
            title: "Application Architecture",
            description:
              "Understand architectural decisions in full-stack systems.",
            duration: 40,
            contentPath: "advanced-full-stack/01-architecture.mdx",
          },
          {
            slug: "clean-architecture",
            title: "Clean Architecture",
            description:
              "Separate responsibilities for maintainable systems.",
            duration: 45,
            contentPath: "advanced-full-stack/02-clean-architecture.mdx",
          },
          {
            slug: "design-patterns",
            title: "Design Patterns",
            description:
              "Apply reusable software design patterns.",
            duration: 45,
            contentPath: "advanced-full-stack/03-design-patterns.mdx",
          },
          {
            slug: "solid",
            title: "SOLID Principles",
            description:
              "Apply SOLID principles to application architecture.",
            duration: 40,
            contentPath: "advanced-full-stack/04-solid.mdx",
          },
          {
            slug: "domain-driven-design",
            title: "Domain-Driven Design",
            description:
              "Model complex business domains effectively.",
            duration: 50,
            contentPath: "advanced-full-stack/05-ddd.mdx",
          },
          {
            slug: "event-driven",
            title: "Event-Driven Architecture",
            description:
              "Build systems around events and asynchronous communication.",
            duration: 45,
            contentPath: "advanced-full-stack/06-event-driven.mdx",
          },
          {
            slug: "microservices",
            title: "Microservices",
            description:
              "Understand service-oriented application architectures.",
            duration: 50,
            contentPath: "advanced-full-stack/07-microservices.mdx",
          },
          {
            slug: "observability",
            title: "Observability",
            description:
              "Use logging, metrics, tracing, and monitoring effectively.",
            duration: 45,
            contentPath: "advanced-full-stack/08-observability.mdx",
          },
          {
            slug: "scalability",
            title: "Production Scalability",
            description:
              "Design applications that can scale with demand.",
            duration: 50,
            contentPath: "advanced-full-stack/09-scalability.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 27. Projects
  // ============================================================

  {
    slug: "projects",
    title: "Projects",
    description:
      "Build real projects that turn your knowledge into practical development experience.",
    level: "Beginner to Advanced",
    accent: "var(--accent-orange)",

    modules: [
      {
        slug: "beginner-projects",
        title: "Beginner Projects",
        description:
          "Practice HTML, CSS, and basic JavaScript.",

        lessons: [
          {
            slug: "personal-profile",
            title: "Personal Profile Page",
            description:
              "Build a personal profile webpage using HTML and CSS.",
            duration: 60,
            contentPath: "projects/01-personal-profile.mdx",
          },
          {
            slug: "landing-page",
            title: "Responsive Landing Page",
            description:
              "Build a responsive landing page.",
            duration: 90,
            contentPath: "projects/02-landing-page.mdx",
          },
          {
            slug: "calculator",
            title: "JavaScript Calculator",
            description:
              "Build a calculator using JavaScript.",
            duration: 90,
            contentPath: "projects/03-calculator.mdx",
          },
          {
            slug: "todo",
            title: "Todo Application",
            description:
              "Build a browser-based todo application.",
            duration: 120,
            contentPath: "projects/04-todo.mdx",
          },
        ],
      },

      {
        slug: "frontend-projects",
        title: "Frontend Projects",
        description:
          "Build increasingly complex frontend applications.",

        lessons: [
          {
            slug: "dashboard",
            title: "Admin Dashboard",
            description:
              "Build a responsive admin dashboard interface.",
            duration: 180,
            contentPath: "projects/05-dashboard.mdx",
          },
          {
            slug: "ecommerce-frontend",
            title: "E-Commerce Frontend",
            description:
              "Build a modern e-commerce frontend.",
            duration: 240,
            contentPath: "projects/06-ecommerce-frontend.mdx",
          },
          {
            slug: "react-application",
            title: "React Application",
            description:
              "Build a complete React application.",
            duration: 240,
            contentPath: "projects/07-react-application.mdx",
          },
          {
            slug: "nextjs-application",
            title: "Next.js Application",
            description:
              "Build a production-style Next.js application.",
            duration: 300,
            contentPath: "projects/08-nextjs-application.mdx",
          },
        ],
      },

      {
        slug: "full-stack-projects",
        title: "Full-Stack Projects",
        description:
          "Build complete applications with frontend, backend, APIs, and databases.",

        lessons: [
          {
            slug: "authentication-project",
            title: "Authentication System",
            description:
              "Build a complete authentication system.",
            duration: 240,
            contentPath: "projects/09-authentication.mdx",
          },
          {
            slug: "blog-platform",
            title: "Blog Platform",
            description:
              "Build a complete full-stack blog platform.",
            duration: 300,
            contentPath: "projects/10-blog.mdx",
          },
          {
            slug: "ecommerce",
            title: "Full-Stack E-Commerce",
            description:
              "Build a complete e-commerce application.",
            duration: 480,
            contentPath: "projects/11-ecommerce.mdx",
          },
          {
            slug: "saas",
            title: "SaaS Application",
            description:
              "Build a production-style SaaS application.",
            duration: 600,
            contentPath: "projects/12-saas.mdx",
          },
          {
            slug: "social-platform",
            title: "Social Platform",
            description:
              "Build a social application with authentication and user interactions.",
            duration: 600,
            contentPath: "projects/13-social-platform.mdx",
          },
          {
            slug: "capstone",
            title: "Full-Stack Capstone",
            description:
              "Build a complete production-style full-stack application.",
            duration: 900,
            contentPath: "projects/14-capstone.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 28. Interview Preparation
  // ============================================================

  {
    slug: "interview-preparation",
    title: "Interview Preparation",
    description:
      "Prepare for frontend, backend, full-stack, JavaScript, React, database, API, and system design interviews.",
    level: "Intermediate to Advanced",
    accent: "var(--accent-coral)",

    modules: [
      {
        slug: "technical-interviews",
        title: "Technical Interviews",
        description:
          "Prepare for common web development technical interviews.",

        lessons: [
          {
            slug: "html-questions",
            title: "HTML Interview Questions",
            description:
              "Practice common HTML interview concepts.",
            duration: 45,
            contentPath: "interviews/01-html.mdx",
          },
          {
            slug: "css-questions",
            title: "CSS Interview Questions",
            description:
              "Practice common CSS interview concepts.",
            duration: 60,
            contentPath: "interviews/02-css.mdx",
          },
          {
            slug: "javascript-questions",
            title: "JavaScript Interview Questions",
            description:
              "Practice JavaScript interview concepts.",
            duration: 90,
            contentPath: "interviews/03-javascript.mdx",
          },
          {
            slug: "react-questions",
            title: "React Interview Questions",
            description:
              "Practice React interview concepts.",
            duration: 60,
            contentPath: "interviews/04-react.mdx",
          },
          {
            slug: "node-questions",
            title: "Node.js Interview Questions",
            description:
              "Practice Node.js and backend interview concepts.",
            duration: 60,
            contentPath: "interviews/05-node.mdx",
          },
          {
            slug: "database-questions",
            title: "Database Interview Questions",
            description:
              "Practice SQL and database interview concepts.",
            duration: 60,
            contentPath: "interviews/06-databases.mdx",
          },
          {
            slug: "api-questions",
            title: "API Interview Questions",
            description:
              "Practice API and HTTP interview concepts.",
            duration: 45,
            contentPath: "interviews/07-apis.mdx",
          },
          {
            slug: "system-design-questions",
            title: "System Design Questions",
            description:
              "Practice system design interview scenarios.",
            duration: 90,
            contentPath: "interviews/08-system-design.mdx",
          },
          {
            slug: "coding-problems",
            title: "Coding Problems",
            description:
              "Practice programming and problem-solving questions.",
            duration: 120,
            contentPath: "interviews/09-coding.mdx",
          },
          {
            slug: "mock-interviews",
            title: "Mock Interviews",
            description:
              "Practice complete technical interview scenarios.",
            duration: 120,
            contentPath: "interviews/10-mock-interviews.mdx",
          },
        ],
      },
    ],
  },

  // ============================================================
  // 29. Career
  // ============================================================

  {
    slug: "career",
    title: "Career & Freelancing",
    description:
      "Learn how to turn your development skills into professional opportunities, freelance projects, and a strong portfolio.",
    level: "Beginner to Advanced",
    accent: "var(--accent-orange)",

    modules: [
      {
        slug: "career-fundamentals",
        title: "Career Fundamentals",
        description:
          "Build the professional foundation required for a development career.",

        lessons: [
          {
            slug: "portfolio",
            title: "Developer Portfolio",
            description:
              "Build a portfolio that demonstrates your skills.",
            duration: 60,
            contentPath: "career/01-portfolio.mdx",
          },
          {
            slug: "resume",
            title: "Developer Resume",
            description:
              "Create a clear and effective technical resume.",
            duration: 45,
            contentPath: "career/02-resume.mdx",
          },
          {
            slug: "github-profile",
            title: "GitHub Profile",
            description:
              "Create a professional GitHub presence.",
            duration: 30,
            contentPath: "career/03-github-profile.mdx",
          },
          {
            slug: "freelancing",
            title: "Freelancing Fundamentals",
            description:
              "Understand how freelance development works.",
            duration: 45,
            contentPath: "career/04-freelancing.mdx",
          },
          {
            slug: "client-communication",
            title: "Client Communication",
            description:
              "Communicate effectively with development clients.",
            duration: 45,
            contentPath: "career/05-client-communication.mdx",
          },
          {
            slug: "project-estimation",
            title: "Project Estimation",
            description:
              "Estimate development projects realistically.",
            duration: 45,
            contentPath: "career/06-estimation.mdx",
          },
          {
            slug: "deployment-for-clients",
            title: "Deployment for Clients",
            description:
              "Deliver and maintain deployed client applications.",
            duration: 45,
            contentPath: "career/07-client-deployment.mdx",
          },
          {
            slug: "professional-workflow",
            title: "Professional Development Workflow",
            description:
              "Build a reliable workflow from requirements to deployment.",
            duration: 60,
            contentPath: "career/08-professional-workflow.mdx",
          },
        ],
      },
    ],
  },
];