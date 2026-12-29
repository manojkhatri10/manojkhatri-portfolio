
"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Code2,
  Monitor,
  Server,
  Database,
  BrainCircuit,
  Cloud,
  Gamepad2,
  Users,
  Layers3,
  Cpu,
  BarChart3,
  ArrowUpRight,
  Sparkles,
  Terminal,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

type Category =
  | "All Skills"
  | "Software"
  | "Data & AI"
  | "Tools";

interface SkillGroup {
  id: string;
  title: string;
  description: string;
  category: Exclude<Category, "All Skills">;
  icon: LucideIcon;
  skills: string[];
  color: string;
  background: string;
}

const categories: Category[] = [
  "All Skills",
  "Software",
  "Data & AI",
  "Tools",
];

const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description:
      "Languages used across software development, problem-solving, and data analysis.",
    category: "Software",
    icon: Code2,
    skills: [
      "Python",
      "Java",
      "JavaScript",
      "TypeScript",
      "C/C++",
      "C#",
      "R",
    ],
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-500/10",
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Building responsive, interactive, and accessible web interfaces.",
    category: "Software",
    icon: Monitor,
    skills: [
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Motion",
    ],
    color: "text-purple-600 dark:text-purple-400",
    background: "bg-purple-500/10",
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description:
      "Developing backend services, application logic, and API integrations.",
    category: "Software",
    icon: Server,
    skills: [
      "Spring Boot",
      "Node.js",
      "REST APIs",
      "GraphQL",
      "Apollo GraphQL",
      "Clerk",
    ],
    color: "text-emerald-600 dark:text-emerald-400",
    background: "bg-emerald-500/10",
  },
  {
    id: "data",
    title: "Databases & Analytics",
    description:
      "Working with databases, numerical computing, data management, and statistical analysis.",
    category: "Data & AI",
    icon: Database,
    skills: [
      "MongoDB",
      "Mongoose",
      "NumPy",
      "Microsoft Excel",
      "Applied Statistics",
    ],
    color: "text-amber-600 dark:text-amber-400",
    background: "bg-amber-500/10",
  },
  {
    id: "ai",
    title: "AI & Computer Vision",
    description:
      "Exploring intelligent applications through computer vision and real-time gesture recognition.",
    category: "Data & AI",
    icon: BrainCircuit,
    skills: [
      "OpenCV",
      "MediaPipe",
      "Computer Vision",
      "Hand Tracking",
    ],
    color: "text-pink-600 dark:text-pink-400",
    background: "bg-pink-500/10",
  },
  {
    id: "cloud",
    title: "Cloud & Developer Tools",
    description:
      "Tools for version control, development workflows, deployment, and cloud fundamentals.",
    category: "Tools",
    icon: Cloud,
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "AWS",
      "GitHub Actions",
      "Vercel",
    ],
    color: "text-cyan-600 dark:text-cyan-400",
    background: "bg-cyan-500/10",
  },
  {
    id: "games",
    title: "Game & 3D Development",
    description:
      "Creating interactive experiences, games, and three-dimensional graphics.",
    category: "Software",
    icon: Gamepad2,
    skills: [
      "Unity",
      "Three.js",
      "POV-Ray",
    ],
    color: "text-indigo-600 dark:text-indigo-400",
    background: "bg-indigo-500/10",
  },
  {
    id: "collaboration",
    title: "Productivity & Collaboration",
    description:
      "Supporting efficient development, documentation, and professional collaboration.",
    category: "Tools",
    icon: Users,
    skills: [
      "SharePoint",
      "Basecamp",
      "Microsoft Forms",
      "VS Code",
      "GitHub Codespaces",
    ],
    color: "text-teal-600 dark:text-teal-400",
    background: "bg-teal-500/10",
  },
];

const focusAreas = [
  {
    title: "Software Engineering",
    icon: Layers3,
    description:
      "Building practical software solutions through full-stack development, object-oriented programming, API integration, and software engineering principles.",
    skills: [
      "Full-Stack Development",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "API Integration",
    ],
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-500/10",
  },
  {
    title: "Data Engineering & Analytics",
    icon: BarChart3,
    description:
      "Applying programming, database technologies, and mathematical foundations to organize, analyze, and understand data.",
    skills: [
      "Data Management",
      "Database Systems",
      "Statistical Analysis",
      "Data Reporting",
    ],
    color: "text-emerald-600 dark:text-emerald-400",
    background: "bg-emerald-500/10",
  },
  {
    title: "Artificial Intelligence & ML",
    icon: BrainCircuit,
    description:
      "Developing my knowledge of artificial intelligence and machine learning through computer vision projects, mathematical foundations, and graduate study.",
    skills: [
      "Computer Vision",
      "Python Programming",
      "Applied Mathematics",
      "Machine Learning Interests",
    ],
    color: "text-purple-600 dark:text-purple-400",
    background: "bg-purple-500/10",
  },
];

const currentlyExploring = [
  "Machine Learning",
  "Data Engineering",
  "Artificial Intelligence",
  "Advanced Software Engineering",
];

export default function Skills() {
  const reduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] =
    useState<Category>("All Skills");

  const filteredGroups = skillGroups.filter(
    (group) =>
      activeCategory === "All Skills" ||
      group.category === activeCategory
  );

  const totalSkills = new Set(
    skillGroups.flatMap((group) => group.skills)
  ).size;

  const stats = [
    {
      value: totalSkills.toString(),
      label: "Technologies & Skills",
      icon: Terminal,
      color: "text-blue-600 dark:text-blue-400",
      background: "bg-blue-500/10",
    },
    {
      value: skillGroups.length.toString(),
      label: "Skill Categories",
      icon: Layers3,
      color: "text-purple-600 dark:text-purple-400",
      background: "bg-purple-500/10",
    },
    {
      value: focusAreas.length.toString(),
      label: "Career Focus Areas",
      icon: Cpu,
      color: "text-emerald-600 dark:text-emerald-400",
      background: "bg-emerald-500/10",
    },
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden
        bg-background py-24 sm:py-32"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -left-40 top-32 h-96 w-96
          rounded-full bg-blue-500/5
          blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -right-40 bottom-32 h-96 w-96
          rounded-full bg-purple-500/5
          blur-[120px]"
      />

      <div
        className="relative mx-auto max-w-7xl
          px-6 sm:px-10 lg:px-16"
      >
        {/* Section heading */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span
            className="mb-4 inline-flex
              items-center gap-2 rounded-full
              border border-primary/20
              bg-primary/5 px-4 py-2
              text-xs font-semibold
              tracking-widest text-primary"
          >
            <Cpu size={15} />
            06 / TECHNICAL SKILLS
          </span>

          <h2
            id="skills-heading"
            className="mb-5 text-4xl font-bold
              tracking-tight text-foreground
              sm:text-5xl lg:text-6xl"
          >
            My Technical{" "}
            <span className="gradient-text">
              Arsenal.
            </span>
          </h2>

          <p
            className="mx-auto max-w-2xl
              text-base leading-relaxed
              text-muted sm:text-lg"
          >
            A collection of technologies,
            frameworks, and tools I have worked
            with through academic projects,
            professional experience, and
            continuous learning.
          </p>
        </motion.div>

        {/* Skill statistics */}
        <div
          className="mb-12 grid grid-cols-1
            gap-4 sm:grid-cols-3"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: reduceMotion
                    ? 0
                    : index * 0.1,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -5 }
                }
                className="flex items-center
                  gap-4 rounded-2xl border
                  border-border bg-card p-5
                  sm:flex-col sm:p-7
                  sm:text-center"
              >
                <div
                  className={`flex h-12 w-12
                    shrink-0 items-center
                    justify-center rounded-xl
                    ${stat.background}
                    ${stat.color}`}
                >
                  <Icon size={24} />
                </div>

                <div>
                  <p
                    className={`text-3xl
                      font-extrabold sm:text-4xl
                      ${stat.color}`}
                  >
                    {stat.value}
                  </p>

                  <p
                    className="mt-1 text-sm
                      font-medium text-muted"
                  >
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Skill filters */}
        <div
          role="group"
          aria-label="Filter technical skills"
          className="mb-8 flex flex-wrap
            justify-center gap-2 sm:gap-3"
        >
          {categories.map((category) => {
            const isActive =
              activeCategory === category;

            return (
              <motion.button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  setActiveCategory(category)
                }
                whileTap={
                  reduceMotion
                    ? undefined
                    : { scale: 0.96 }
                }
                className={`relative rounded-full
                  border px-4 py-2.5
                  text-sm font-semibold
                  transition-colors sm:px-6
                  ${
                    isActive
                      ? "border-blue-600 text-white"
                      : "border-border bg-card text-muted hover:text-foreground"
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={
                      reduceMotion
                        ? undefined
                        : "active-skill-filter"
                    }
                    className="absolute inset-0
                      rounded-full bg-blue-600"
                    transition={{
                      duration: reduceMotion
                        ? 0
                        : 0.25,
                    }}
                  />
                )}

                <span className="relative z-10">
                  {category}
                </span>
              </motion.button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="mb-6 text-sm text-muted"
        >
          Showing {filteredGroups.length} of{" "}
          {skillGroups.length} skill categories
        </p>

        {/* Animated skills grid */}
        <motion.div
          layout={!reduceMotion}
          className="relative grid gap-5
            md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="sync">
            {filteredGroups.map((group) => {
              const Icon = group.icon;

              return (
                <motion.article
                  key={group.id}
                  layout={!reduceMotion}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 20 }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.97,
                        }
                  }
                  transition={{
                    duration: reduceMotion
                      ? 0
                      : 0.3,
                  }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -4 }
                  }
                  className="group relative
                    overflow-hidden rounded-3xl
                    border border-border
                    bg-card p-6
                    transition-colors
                    hover:border-primary/40"
                >
                  {/* Decorative glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none
                      absolute -right-12 -top-12
                      h-40 w-40 rounded-full
                      blur-3xl
                      ${group.background}`}
                  />

                  <div className="relative">
                    <div
                      className="mb-5 flex
                        items-center
                        justify-between"
                    >
                      <div
                        className={`flex h-14
                          w-14 items-center
                          justify-center
                          rounded-2xl
                          ${group.background}
                          ${group.color}`}
                      >
                        <Icon size={27} />
                      </div>

                      <span
                        className="rounded-full
                          border border-border
                          bg-surface px-3 py-1
                          text-xs font-medium
                          text-muted"
                      >
                        {group.skills.length} skills
                      </span>
                    </div>

                    <h3
                      className="text-xl font-bold
                        text-foreground"
                    >
                      {group.title}
                    </h3>

                    <p
                      className="mt-3 text-sm
                        leading-relaxed text-muted"
                    >
                      {group.description}
                    </p>

                    {/* Individual skills */}
                    <div
                      className="mt-6 flex
                        flex-wrap gap-2
                        border-t border-border
                        pt-5"
                    >
                      {group.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={
                            reduceMotion
                              ? undefined
                              : { y: -2 }
                          }
                          className="inline-flex
                            cursor-default
                            items-center gap-1.5
                            rounded-lg border
                            border-border
                            bg-surface px-3 py-2
                            text-xs font-medium
                            text-foreground
                            transition-colors
                            hover:border-primary/30
                            hover:text-primary"
                        >
                          <span
                            aria-hidden="true"
                            className={`h-1.5
                              w-1.5 shrink-0
                              rounded-full
                              bg-current
                              ${group.color}`}
                          />

                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Career focus areas */}
        <div className="mt-24">
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10 text-center"
          >
            <h3
              className="text-3xl font-bold
                tracking-tight text-foreground
                sm:text-4xl"
            >
              My Areas of{" "}
              <span className="gradient-text">
                Focus.
              </span>
            </h3>

            <p
              className="mx-auto mt-4
                max-w-xl leading-relaxed
                text-muted"
            >
              Combining my computer science
              background and applied mathematics
              foundation to pursue meaningful
              technical opportunities.
            </p>
          </motion.div>

          <div
            className="grid gap-6
              lg:grid-cols-3"
          >
            {focusAreas.map((focus, index) => {
              const Icon = focus.icon;

              return (
                <motion.article
                  key={focus.title}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 25 }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: reduceMotion
                      ? 0
                      : index * 0.1,
                  }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -5 }
                  }
                  className="gradient-border
                    relative flex flex-col
                    rounded-3xl border
                    border-border bg-card p-7"
                >
                  <div
                    className={`mb-6 flex
                      h-16 w-16 items-center
                      justify-center rounded-2xl
                      ${focus.background}
                      ${focus.color}`}
                  >
                    <Icon size={32} />
                  </div>

                  <h4
                    className="text-xl
                      font-bold text-foreground"
                  >
                    {focus.title}
                  </h4>

                  <p
                    className="mt-4 text-sm
                      leading-relaxed text-muted"
                  >
                    {focus.description}
                  </p>

                  <div
                    className="mt-auto
                      space-y-3 pt-6"
                  >
                    {focus.skills.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center
                          gap-2 text-sm
                          text-muted"
                      >
                        <ArrowUpRight
                          size={15}
                          className={`shrink-0
                            ${focus.color}`}
                        />

                        {skill}
                      </div>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Continuous learning */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-14
            overflow-hidden rounded-3xl
            border border-primary/20
            bg-linear-to-br
            from-primary/5
            via-card to-purple-500/5
            p-8 text-center sm:p-12"
        >
          <div
            className="mx-auto mb-5 flex
              h-14 w-14 items-center
              justify-center rounded-2xl
              bg-primary/10 text-primary"
          >
            <Sparkles size={27} />
          </div>

          <span
            className="mb-4 inline-flex
              items-center gap-2 rounded-full
              border border-emerald-500/20
              bg-emerald-500/10 px-3 py-1.5
              text-xs font-semibold
              text-emerald-700
              dark:text-emerald-400"
          >
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex
                  h-full w-full animate-ping
                  rounded-full bg-emerald-500
                  opacity-75"
              />

              <span
                className="relative inline-flex
                  h-2 w-2 rounded-full
                  bg-emerald-500"
              />
            </span>

            Continuous Learning
          </span>

          <h3
            className="text-2xl font-bold
              text-foreground sm:text-3xl"
          >
            Always Curious.{" "}
            <span className="gradient-text">
              Always Growing.
            </span>
          </h3>

          <p
            className="mx-auto mt-4
              max-w-2xl leading-relaxed
              text-muted"
          >
            Technology never stops evolving,
            and neither should we. As I begin
            my graduate studies in computer
            science, I am continuing to expand
            my technical knowledge and explore
            new areas of software development,
            data, and artificial intelligence.
          </p>

          <div
            className="mt-7 flex flex-wrap
              justify-center gap-3"
          >
            {currentlyExploring.map((topic) => (
              <motion.span
                key={topic}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -3 }
                }
                className="rounded-full border
                  border-border bg-card
                  px-4 py-2 text-sm
                  font-medium text-foreground
                  transition-colors
                  hover:border-primary/40"
              >
                {topic}
              </motion.span>
            ))}
          </div>

          <motion.a
            href="#projects"
            whileHover={
              reduceMotion
                ? undefined
                : { y: -3 }
            }
            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.97 }
            }
            className="mt-8 inline-flex
              items-center justify-center
              gap-2 rounded-xl bg-blue-600
              px-6 py-3.5 text-sm
              font-semibold text-white
              transition-colors
              hover:bg-blue-700"
          >
            <Code2 size={18} />
            See My Skills in Action
            <ArrowUpRight size={16} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
