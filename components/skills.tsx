const categories = [
  {
    title: "Frontend Engineering",
    skills: [
      {
        name: "React & Next.js",
        subskills: [
          "React 19",
          "App Router",
          "Server Components",
          "SSR / SSG / ISR",
          "State Management",
        ],
      },
      {
        name: "TypeScript",
        subskills: ["Type-Safe APIs", "Modern JavaScript"],
      },
      {
        name: "React Native",
        subskills: ["Cross-platform Mobile Apps"],
      },
      {
        name: "Styling & UI",
        subskills: [
          "Tailwind CSS",
          "SASS/SCSS",
          "Chakra UI",
          "Material UI",
          "Responsive Design",
          "Design Systems",
          "Figma",
        ],
      },
    ],
  },
  {
    title: "Quality, Security & Accessibility",
    skills: [
      {
        name: "Testing",
        subskills: [
          "Jest",
          "React Testing Library",
          "Cypress",
          "Test-Driven Development",
        ],
      },
      {
        name: "Accessibility",
        subskills: [
          "WCAG 2.1 AA",
          "Semantic HTML",
          "ARIA",
          "Keyboard Navigation",
        ],
      },
      {
        name: "Frontend Security",
        subskills: [
          "XSS Prevention",
          "CSP Headers",
          "Secure Cookie & Token Handling",
          "JWT Authentication",
        ],
      },
      {
        name: "Performance & SEO",
        subskills: [
          "Code Splitting",
          "Bundle Analysis",
          "Core Web Vitals",
          "Lighthouse Audits",
          "Metadata & Open Graph",
          "Structured Data",
        ],
      },
    ],
  },
  {
    title: "Backend & Data",
    skills: [
      {
        name: "Node.js",
        subskills: ["Express", "REST APIs", "Authentication"],
      },
      {
        name: "Python",
        subskills: ["Django", "Flask"],
      },
      {
        name: "Databases",
        subskills: [
          "PostgreSQL",
          "MySQL",
          "MongoDB",
          "Redis",
          "Supabase",
          "Firebase",
        ],
      },
    ],
  },
  {
    title: "Platforms & Practices",
    skills: [
      {
        name: "Build Tooling",
        subskills: ["Turbopack", "Webpack", "Vite"],
      },
      {
        name: "Cloud & DevOps",
        subskills: [
          "AWS",
          "Azure",
          "Docker",
          "Sentry",
          "GitHub Actions",
          "Vercel",
          "Jenkins",
          "NGINX",
        ],
      },
      {
        name: "Engineering Practices",
        subskills: [
          "Code Reviews",
          "Agile & Scrum",
          "Technical Documentation",
          "Mentoring",
        ],
      },
    ],
  },
];

export function Skills() {
  return (
    <section className="mb-8 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-500">
      <h2 className="sr-only">Skills</h2>

      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
        {categories.map((category) => (
          <div key={category.title}>
            <h3 className="mb-3 border-b border-slate-200 dark:border-slate-800 pb-2 text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 font-sans transition-colors duration-500">
              {category.title}
            </h3>
            <dl className="space-y-3">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="sm:grid sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-x-4"
                >
                  <dt className="text-sm font-semibold text-slate-950 dark:text-white font-sans transition-colors duration-500">
                    {skill.name}
                  </dt>
                  <dd className="mt-0.5 sm:mt-0 text-[13px] leading-snug sm:text-sm text-slate-600 dark:text-slate-400 font-sans transition-colors duration-500">
                    {skill.subskills.join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
