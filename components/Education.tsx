
"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  GraduationCap,
  CalendarDays,
  MapPin,
  BookOpen,
  Award,
  BriefcaseBusiness,
  ArrowUpRight,
} from "lucide-react";

const education = [
  {
    degree: "Master of Science",
    major: "Computer Science",
    minor: null,
    university: "The University of Akron",
    location: "Akron, Ohio, United States",
    period: "Jan 2027 – Dec 2028 (Expected)",
    status: "Incoming",
    statusClass:
      "bg-blue-500/10 text-blue-700 dark:text-blue-400",
    color: "text-purple-600 dark:text-purple-400",
    iconBackground: "bg-purple-500/10",
    description:
      "Continuing my academic journey with graduate-level studies in computer science, with interests in artificial intelligence, machine learning, software engineering, and data-driven systems.",
    highlights: [
      {
        icon: BriefcaseBusiness,
        text: "Graduate Teaching Assistantship",
      },
      {
        icon: BookOpen,
        text: "Non-thesis master's program",
      },
    ],
    tagHeading: "Areas of Interest",
    tags: [
      "Artificial Intelligence",
      "Machine Learning",
      "Software Engineering",
      "Data Engineering",
    ],
  },
  {
    degree: "Bachelor of Science",
    major: "Computer Science",
    minor: "Minor in Applied Mathematics",
    university: "The University of Akron",
    location: "Akron, Ohio, United States",
    period: "Aug 2022 – Dec 2026",
    status: "Graduated",
    statusClass:
      "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    color: "text-blue-600 dark:text-blue-400",
    iconBackground: "bg-blue-500/10",
    description:
      "Developed a foundation in computer science and applied mathematics through coursework, software development projects, algorithmic problem-solving, and interdisciplinary learning.",
    highlights: [
      {
        icon: Award,
        text: "Williams Honors College",
      },
      {
        icon: Award,
        text: "Honors and Presidential Scholarships",
      },
      {
        icon: BookOpen,
        text: "Honors Project: CodeZip",
      },
    ],
    tagHeading: "Academic Foundations",
    tags: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Web Development",
      "Applied Statistics",
      "Differential Equations",
      "Database Systems",
    ],
  },
];

export default function Education() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative overflow-hidden
        bg-background py-24 sm:py-32"
    >
      {/* Decorative lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          right-0 top-0 h-96 w-96 rounded-full
          bg-purple-500/5 blur-[120px]"
      />

      <div
        className="relative mx-auto max-w-6xl
          px-6 sm:px-10 lg:px-16"
      >
        {/* Section header */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center sm:mb-20"
        >
          <span
            className="mb-4 inline-flex
              items-center gap-2 rounded-full
              border border-primary/20 bg-primary/5
              px-4 py-2 text-xs font-semibold
              tracking-widest text-primary"
          >
            <GraduationCap size={16} />
            02 / EDUCATION
          </span>

          <h2
            id="education-heading"
            className="mb-5 text-4xl font-bold
              tracking-tight text-foreground
              sm:text-5xl lg:text-6xl"
          >
            My Academic{" "}
            <span className="gradient-text">
              Journey.
            </span>
          </h2>

          <p
            className="mx-auto max-w-2xl
              text-base leading-relaxed
              text-muted sm:text-lg"
          >
            Building a strong foundation through
            education, exploration, and continuous
            learning.
          </p>
        </motion.div>

        {/* Academic timeline */}
        <div className="relative space-y-10">
          {/* Timeline connector */}
          <div
            aria-hidden="true"
            className="absolute bottom-12
              left-6 top-8 w-px
              bg-linear-to-b from-purple-500/60
              via-blue-500/40 to-transparent
              sm:left-8"
          />

          {education.map((item, index) => (
            <motion.article
              key={item.degree}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 30 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.6,
                delay: reduceMotion
                  ? 0
                  : index * 0.15,
              }}
              className="relative flex
                items-start gap-4 sm:gap-8"
            >
              {/* Timeline icon */}
              <div
                className={`relative z-10 flex
                  h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-2xl border border-border
                  bg-card sm:h-16 sm:w-16
                  ${item.color}`}
              >
                <GraduationCap
                  className="h-6 w-6 sm:h-8 sm:w-8"
                />
              </div>

              {/* Education card */}
              <div
                className="group relative min-w-0
                  flex-1 overflow-hidden
                  rounded-3xl border border-border
                  bg-card p-5 transition-colors
                  duration-300
                  hover:border-primary/40
                  sm:p-8 lg:p-10"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none
                    absolute -right-20 -top-20
                    h-56 w-56 rounded-full
                    bg-primary/5 blur-3xl"
                />

                <div className="relative">
                  {/* Status and dates */}
                  <div
                    className="mb-5 flex flex-wrap
                      items-center gap-3"
                  >
                    <span
                      className={`rounded-full
                        px-3 py-1.5 text-xs
                        font-semibold
                        ${item.statusClass}`}
                    >
                      {item.status}
                    </span>

                    <div
                      className="flex items-center
                        gap-2 text-xs text-muted
                        sm:text-sm"
                    >
                      <CalendarDays
                        size={15}
                        className="shrink-0"
                      />

                      {item.period}
                    </div>
                  </div>

                  {/* Degree details */}
                  <h3
                    className="text-2xl font-bold
                      tracking-tight text-foreground
                      sm:text-3xl"
                  >
                    {item.degree}
                  </h3>

                  <p
                    className={`mt-1 text-xl
                      font-semibold sm:text-2xl
                      ${item.color}`}
                  >
                    {item.major}
                  </p>

                  {item.minor && (
                    <p className="mt-2 text-muted">
                      {item.minor}
                    </p>
                  )}

                  <div className="mt-5 space-y-2">
                    <a
                      href="https://www.uakron.edu/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex
                        items-center gap-2
                        font-semibold text-foreground
                        transition-colors
                        hover:text-primary"
                    >
                      {item.university}

                      <ArrowUpRight
                        size={16}
                        className="shrink-0 text-primary"
                      />
                    </a>

                    <div
                      className="flex items-center
                        gap-2 text-sm text-muted"
                    >
                      <MapPin
                        size={16}
                        className="shrink-0"
                      />

                      {item.location}
                    </div>
                  </div>

                  <p
                    className="mt-6 leading-relaxed
                      text-muted"
                  >
                    {item.description}
                  </p>

                  {/* Academic highlights */}
                  <div
                    className="mt-6 space-y-3
                      border-t border-border pt-6"
                  >
                    {item.highlights.map((highlight) => {
                      const Icon = highlight.icon;

                      return (
                        <div
                          key={highlight.text}
                          className="flex items-center
                            gap-3"
                        >
                          <div
                            className={`flex h-9
                              w-9 shrink-0 items-center
                              justify-center rounded-lg
                              ${item.iconBackground}
                              ${item.color}`}
                          >
                            <Icon size={18} />
                          </div>

                          <span
                            className="text-sm
                              font-medium
                              text-foreground"
                          >
                            {highlight.text}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Coursework and interests */}
                  <div className="mt-7">
                    <h4
                      className="mb-3 text-xs
                        font-semibold uppercase
                        tracking-widest text-muted"
                    >
                      {item.tagHeading}
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg
                            border border-border
                            bg-surface px-3 py-1.5
                            text-xs font-medium
                            text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
