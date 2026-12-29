
"use client";

import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Code2,
  Terminal,
  BookOpen,
  Hand,
  Box,
  Gamepad2,
  LayoutTemplate,
  Github,
  ExternalLink,
  ArrowUpRight,
  ChevronDown,
  CheckCircle2,
  Layers3,
  Star,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

type Category =
  | "All Projects"
  | "Full Stack"
  | "AI/ML"
  | "3D & Games";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: Exclude<Category, "All Projects">;
  icon: LucideIcon;
  tags: string[];
  features: string[];
  color: string;
  background: string;
  gradient: string;
  featured?: boolean;
  github?: string;
  demo?: string;
}

const categories: Category[] = [
  "All Projects",
  "Full Stack",
  "AI/ML",
  "3D & Games",
];

const projects: Project[] = [
  {
    id: "codezip",
    title: "CodeZip",
    subtitle: "Undergraduate Honors Project",
    description:
      "A full-stack coding platform integrating a modern frontend, backend services, user authentication, database management, and Python code execution.",
    category: "Full Stack",
    icon: Terminal,
    featured: true,
    tags: [
      "React",
      "Java",
      "Spring Boot",
      "MongoDB",
      "Python",
      "Clerk",
    ],
    features: [
      "Full-stack architecture using React and Spring Boot",
      "Python code execution functionality",
      "User authentication through Clerk",
      "Database integration using MongoDB",
      "Frontend and backend communication through APIs",
      "Developed as an undergraduate honors project",
    ],
    color: "text-purple-600 dark:text-purple-400",
    background: "bg-purple-500/10",
    gradient:
      "from-purple-500/20 via-indigo-500/10 to-blue-500/10",
  },
  {
    id: "airdraw",
    title: "AirDraw",
    subtitle: "Computer Vision Application",
    description:
      "A real-time webcam-based virtual drawing system that allows users to draw through hand gestures using computer vision.",
    category: "AI/ML",
    icon: Hand,
    tags: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "NumPy",
    ],
    features: [
      "Real-time hand landmark detection",
      "Gesture-based virtual drawing",
      "Webcam video processing",
      "Computer vision using OpenCV and MediaPipe Hands",
    ],
    color: "text-emerald-600 dark:text-emerald-400",
    background: "bg-emerald-500/10",
    gradient:
      "from-emerald-500/20 via-teal-500/10 to-cyan-500/10",
    github:
      "https://github.com/manojkhatri10/Webcam-Based-Virtual-Drawing-System",
  },
  {
    id: "bookfinder",
    title: "BookFinder",
    subtitle: "Book Discovery Web Application",
    description:
      "A modern web application integrating the Google Books API to help users discover books and explore relevant information.",
    category: "Full Stack",
    icon: BookOpen,
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "REST API",
      "Google Books API",
    ],
    features: [
      "Book search using the Google Books API",
      "Book titles and author information",
      "Book cover images and ratings",
      "Component-based web application architecture",
    ],
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-500/10",
    gradient:
      "from-blue-500/20 via-cyan-500/10 to-indigo-500/10",
    github:
      "https://github.com/manojkhatri10/BookFinder",
  },
  {
    id: "portfolio",
    title: "Personal Portfolio",
    subtitle: "Developer Portfolio Website",
    description:
      "A responsive developer portfolio showcasing my education, professional experience, technical skills, and software projects through a modern interactive interface.",
    category: "Full Stack",
    icon: LayoutTemplate,
    tags: [
      "Next.js 16",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Vercel",
    ],
    features: [
      "Dark and light theme switching",
      "Scroll-triggered animations",
      "Responsive desktop and mobile navigation",
      "Interactive project filtering",
      "Static page generation with Next.js",
      "Version control and deployment workflows",
    ],
    color: "text-indigo-600 dark:text-indigo-400",
    background: "bg-indigo-500/10",
    gradient:
      "from-indigo-500/20 via-purple-500/10 to-pink-500/10",
    github:
      "https://github.com/manojkhatri10/manojkhatri-portfolio",
  },
  {
    id: "zippycode",
    title: "ZippyCode",
    subtitle: "Code Sharing Platform",
    description:
      "A web-based coding platform designed to help students and instructors share, retrieve, and manage code snippets through a user-friendly interface.",
    category: "Full Stack",
    icon: Code2,
    tags: [
      "React",
      "JavaScript",
      "Tailwind CSS",
    ],
    features: [
      "Code snippet sharing and management",
      "User-focused interface design",
      "Component-based frontend development",
    ],
    color: "text-pink-600 dark:text-pink-400",
    background: "bg-pink-500/10",
    gradient:
      "from-pink-500/20 via-rose-500/10 to-purple-500/10",
  },
  {
    id: "3d-maze",
    title: "3D Maze",
    subtitle: "Interactive 3D Experience",
    description:
      "An interactive three-dimensional maze project exploring browser-based graphics, spatial environments, and 3D rendering.",
    category: "3D & Games",
    icon: Box,
    tags: [
      "Three.js",
      "JavaScript",
      "WebGL",
    ],
    features: [
      "Browser-based 3D rendering",
      "Interactive maze environment",
      "Three-dimensional scene development",
    ],
    color: "text-amber-600 dark:text-amber-400",
    background: "bg-amber-500/10",
    gradient:
      "from-amber-500/20 via-orange-500/10 to-yellow-500/10",
  },
  {
    id: "endless-runner",
    title: "Endless Runner",
    subtitle: "Unity Game Development",
    description:
      "A Temple Run-style endless runner game featuring obstacle spawning, collision detection, scoring, and progressively increasing difficulty.",
    category: "3D & Games",
    icon: Gamepad2,
    tags: [
      "Unity",
      "C#",
      "Game Development",
    ],
    features: [
      "Dynamic obstacle spawning",
      "Collision detection",
      "Game scoring system",
      "Progressively increasing difficulty",
    ],
    color: "text-cyan-600 dark:text-cyan-400",
    background: "bg-cyan-500/10",
    gradient:
      "from-cyan-500/20 via-blue-500/10 to-teal-500/10",
  },
];

function ProjectCard({
  project,
  reduceMotion,
}: {
  project: Project;
  reduceMotion: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  const Icon = project.icon;

  return (
    <motion.article
      layout={!reduceMotion}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 20 }
      }
      animate={{ opacity: 1, y: 0 }}
      exit={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.97 }
      }
      transition={{
        duration: reduceMotion ? 0 : 0.35,
      }}
      className={`group flex flex-col
        overflow-hidden rounded-3xl
        border border-border bg-card
        transition-colors
        hover:border-primary/40
        ${
          project.featured
            ? "md:col-span-2 xl:col-span-3"
            : ""
        }`}
    >
      <div
        className={`flex flex-1 flex-col
          ${
            project.featured
              ? "lg:grid lg:grid-cols-2"
              : ""
          }`}
      >
        {/* Project visual */}
        <div
          className={`relative flex
            items-center justify-center
            overflow-hidden bg-linear-to-br
            ${project.gradient}
            ${
              project.featured
                ? "min-h-64 lg:min-h-full"
                : "h-48"
            }`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0
              bg-grid opacity-60"
          />

          <div
            aria-hidden="true"
            className={`absolute h-48 w-48
              rounded-full blur-3xl
              ${project.background}`}
          />

          {project.featured && (
            <span
              className="absolute left-4 top-4
                z-10 inline-flex items-center
                gap-1.5 rounded-full
                border border-purple-500/20
                bg-card/90 px-3 py-1.5
                text-xs font-semibold
                text-purple-600
                dark:text-purple-400"
            >
              <Star size={13} />
              Featured Project
            </span>
          )}

          <motion.div
            whileHover={
              reduceMotion
                ? undefined
                : { scale: 1.08, rotate: -5 }
            }
            className="relative flex flex-col
              items-center gap-4 p-8"
          >
            <div
              className={`flex items-center
                justify-center rounded-3xl
                border border-border bg-card/80
                shadow-xl backdrop-blur-xl
                ${project.color}
                ${
                  project.featured
                    ? "h-28 w-28"
                    : "h-20 w-20"
                }`}
            >
              <Icon
                size={project.featured ? 55 : 38}
                strokeWidth={1.6}
              />
            </div>

            <span
              className={`text-xs font-semibold
                uppercase tracking-widest
                ${project.color}`}
            >
              {project.category}
            </span>
          </motion.div>

          <div
            aria-hidden="true"
            className="absolute bottom-4
              right-4 font-mono text-xs
              text-muted opacity-60"
          >
            {"</>"}
          </div>
        </div>

        {/* Project content */}
        <div
          className={`flex flex-1 flex-col
            ${
              project.featured
                ? "p-7 sm:p-10"
                : "p-6"
            }`}
        >
          <div className="mb-3">
            <span
              className={`text-xs font-semibold
                uppercase tracking-wider
                ${project.color}`}
            >
              {project.subtitle}
            </span>
          </div>

          <h3
            className={`font-bold
              tracking-tight text-foreground
              ${
                project.featured
                  ? "text-3xl sm:text-4xl"
                  : "text-xl"
              }`}
          >
            {project.title}
          </h3>

          <p
            className="mt-4 text-sm
              leading-relaxed text-muted
              sm:text-base"
          >
            {project.description}
          </p>

          {/* Technology badges */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg
                  border border-border
                  bg-surface px-2.5 py-1.5
                  text-xs font-medium text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Expandable project details */}
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                id={`project-details-${project.id}`}
                initial={
                  reduceMotion
                    ? false
                    : { height: 0, opacity: 0 }
                }
                animate={{
                  height: "auto",
                  opacity: 1,
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.3,
                }}
                className="overflow-hidden"
              >
                <div
                  className="mt-6 space-y-3
                    border-t border-border pt-5"
                >
                  <h4
                    className="text-sm font-bold
                      text-foreground"
                  >
                    Key Features
                  </h4>

                  {project.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start
                        gap-2 text-sm text-muted"
                    >
                      <CheckCircle2
                        size={16}
                        className={`mt-0.5 shrink-0
                          ${project.color}`}
                      />

                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Project action buttons */}
          <div className="mt-auto pt-6">
            <div
              className="flex flex-wrap
                items-center gap-3
                border-t border-border pt-5"
            >
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={
                  expanded
                    ? `project-details-${project.id}`
                    : undefined
                }
                onClick={() =>
                  setExpanded((previous) => !previous)
                }
                className={`inline-flex items-center
                  gap-2 rounded-xl px-3 py-2.5
                  text-sm font-semibold
                  transition-opacity
                  hover:opacity-75
                  ${project.background}
                  ${project.color}`}
              >
                {expanded
                  ? "Show less"
                  : "Project details"}

                <motion.span
                  animate={{
                    rotate: expanded ? 180 : 0,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.2,
                  }}
                >
                  <ChevronDown size={16} />
                </motion.span>
              </button>

              {/* GitHub repository link */}
              {project.github && (
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source code on GitHub`}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -2 }
                  }
                  whileTap={
                    reduceMotion
                      ? undefined
                      : { scale: 0.97 }
                  }
                  className="inline-flex items-center
                    gap-2 rounded-xl border
                    border-border px-3 py-2.5
                    text-sm font-semibold
                    text-foreground
                    transition-colors
                    hover:bg-surface
                    hover:border-primary/40"
                >
                  <Github size={17} />
                  Code
                  <ArrowUpRight size={14} />
                </motion.a>
              )}

              {/* Live demo link */}
              {project.demo && (
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} live demo`}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -2 }
                  }
                  className="inline-flex items-center
                    gap-2 rounded-xl bg-blue-600
                    px-3 py-2.5 text-sm
                    font-semibold text-white
                    transition-colors
                    hover:bg-blue-700"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </motion.a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const reduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] =
    useState<Category>("All Projects");

  const filteredProjects = projects.filter(
    (project) =>
      activeCategory === "All Projects" ||
      project.category === activeCategory
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden
        bg-background py-24 sm:py-32"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -left-40 top-20 h-96 w-96
          rounded-full bg-indigo-500/5
          blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -right-40 bottom-20 h-96 w-96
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
          whileInView={{ opacity: 1, y: 0 }}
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
            <Layers3 size={15} />
            05 / PROJECTS
          </span>

          <h2
            id="projects-heading"
            className="mb-5 text-4xl font-bold
              tracking-tight text-foreground
              sm:text-5xl lg:text-6xl"
          >
            Ideas Into{" "}
            <span className="gradient-text">
              Reality.
            </span>
          </h2>

          <p
            className="mx-auto max-w-2xl
              text-base leading-relaxed
              text-muted sm:text-lg"
          >
            A collection of projects showcasing
            my technical skills, creativity,
            and passion for building practical
            software solutions.
          </p>
        </motion.div>

        {/* Project category filters */}
        <div
          role="group"
          aria-label="Filter projects"
          className="mb-8 flex flex-wrap
            justify-center gap-2 sm:gap-3"
        >
          {categories.map((category) => {
            const isActive =
              activeCategory === category;

            const count =
              category === "All Projects"
                ? projects.length
                : projects.filter(
                    (project) =>
                      project.category === category
                  ).length;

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
                  transition-colors sm:px-5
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
                        : "project-filter"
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

                <span
                  className="relative z-10
                    inline-flex items-center gap-2"
                >
                  {category}

                  <span
                    className={`rounded-full
                      px-1.5 py-0.5 text-xs
                      ${
                        isActive
                          ? "bg-white/20"
                          : "bg-surface"
                      }`}
                  >
                    {count}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Project count */}
        <div
          aria-live="polite"
          className="mb-6 text-sm text-muted"
        >
          Showing {filteredProjects.length}{" "}
          {filteredProjects.length === 1
            ? "project"
            : "projects"}
        </div>

        {/* Animated project grid */}
        <motion.div
          layout={!reduceMotion}
          className="relative grid items-stretch
            gap-6 md:grid-cols-2
            xl:grid-cols-3"
        >
          <AnimatePresence mode="sync">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                reduceMotion={Boolean(reduceMotion)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub call to action */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 rounded-3xl
            border border-border bg-card
            p-8 text-center sm:p-10"
        >
          <div
            className="mx-auto mb-4 flex
              h-14 w-14 items-center
              justify-center rounded-2xl
              bg-primary/10 text-primary"
          >
            <Github size={28} />
          </div>

          <h3
            className="text-2xl font-bold
              text-foreground"
          >
            Always Building. Always Learning.
          </h3>

          <p
            className="mx-auto mt-3 max-w-xl
              leading-relaxed text-muted"
          >
            Explore my GitHub profile for more
            repositories, experiments, and
            ongoing development projects.
          </p>

          <motion.a
            href="https://github.com/manojkhatri10"
            target="_blank"
            rel="noopener noreferrer"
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
            className="mt-6 inline-flex
              items-center justify-center
              gap-2 rounded-xl bg-blue-600
              px-6 py-3.5 font-semibold
              text-white transition-colors
              hover:bg-blue-700"
          >
            <Github size={19} />
            Explore My GitHub
            <ArrowUpRight size={17} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
