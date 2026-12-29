
"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Trophy,
  Award,
  Medal,
  GraduationCap,
  Code2,
  Sparkles,
  CalendarDays,
} from "lucide-react";

const stats = [
  {
    icon: Trophy,
    value: "2",
    label: "President's List",
    color: "text-amber-600 dark:text-amber-400",
    background: "bg-amber-500/10",
  },
  {
    icon: Award,
    value: "5",
    label: "Dean's List",
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-500/10",
  },
  {
    icon: Medal,
    value: "2",
    label: "Academic Scholarships",
    color: "text-purple-600 dark:text-purple-400",
    background: "bg-purple-500/10",
  },
  {
    icon: Code2,
    value: "1",
    label: "Honors Project",
    color: "text-emerald-600 dark:text-emerald-400",
    background: "bg-emerald-500/10",
  },
];

const achievements = [
  {
    icon: Trophy,
    title: "President's List",
    organization: "The University of Akron",
    description:
      "Recognized for outstanding academic performance during multiple undergraduate semesters.",
    dates: [
      "Spring 2025",
      "Spring 2026",
    ],
    color: "text-amber-600 dark:text-amber-400",
    background: "bg-amber-500/10",
  },
  {
    icon: Award,
    title: "Dean's List",
    organization: "The University of Akron",
    description:
      "Recognized for academic achievement across five undergraduate semesters.",
    dates: [
      "Fall 2022",
      "Spring 2024",
      "Fall 2024",
      "Spring 2025",
      "Fall 2025",
    ],
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-500/10",
  },
  {
    icon: Medal,
    title: "Honors & Presidential Scholarships",
    organization: "The University of Akron",
    description:
      "Recipient of academic scholarships supporting my undergraduate education and academic development.",
    dates: [],
    color: "text-purple-600 dark:text-purple-400",
    background: "bg-purple-500/10",
  },
  {
    icon: GraduationCap,
    title: "Williams Honors College",
    organization: "The University of Akron",
    description:
      "Completed my undergraduate education as a member of the Williams Honors College, including an independent honors project.",
    dates: [
      "2022 – 2026",
    ],
    color: "text-emerald-600 dark:text-emerald-400",
    background: "bg-emerald-500/10",
  },
  {
    icon: Code2,
    title: "Honors Project — CodeZip",
    organization: "Department of Computer Science",
    description:
      "Developed a coding platform integrating modern web technologies, backend services, authentication, database management, and Python code execution.",
    dates: [
      "April 2026",
    ],
    color: "text-pink-600 dark:text-pink-400",
    background: "bg-pink-500/10",
  },
  {
    icon: Sparkles,
    title: "IdeaExchange Presentation",
    organization: "The University of Akron",
    description:
      "Presented my undergraduate honors project, sharing its development process and technical implementation.",
    dates: [
      "May 2026",
    ],
    color: "text-cyan-600 dark:text-cyan-400",
    background: "bg-cyan-500/10",
  },
];

export default function Achievements() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative overflow-hidden
        bg-background py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -right-32 top-0 h-96 w-96 rounded-full
          bg-amber-500/5 blur-[120px]"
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
          className="mb-14 text-center sm:mb-20"
        >
          <span
            className="mb-4 inline-flex items-center
              gap-2 rounded-full border border-primary/20
              bg-primary/5 px-4 py-2 text-xs
              font-semibold tracking-widest text-primary"
          >
            <Trophy size={15} />
            04 / ACHIEVEMENTS
          </span>

          <h2
            id="achievements-heading"
            className="mb-5 text-4xl font-bold
              tracking-tight text-foreground
              sm:text-5xl lg:text-6xl"
          >
            Milestones &{" "}
            <span className="gradient-text">
              Recognition.
            </span>
          </h2>

          <p
            className="mx-auto max-w-2xl
              text-base leading-relaxed
              text-muted sm:text-lg"
          >
            Celebrating academic excellence,
            dedication, and the milestones
            that have shaped my journey.
          </p>
        </motion.div>

        {/* Achievement statistics */}
        <div
          className="mb-10 grid grid-cols-2
            gap-4 lg:grid-cols-4"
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
                    : index * 0.08,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -5 }
                }
                className="rounded-2xl border
                  border-border bg-card
                  p-5 text-center sm:p-7"
              >
                <div
                  className={`mx-auto mb-4 flex
                    h-12 w-12 items-center
                    justify-center rounded-xl
                    ${stat.background}
                    ${stat.color}`}
                >
                  <Icon size={25} />
                </div>

                <p
                  className={`text-4xl
                    font-extrabold ${stat.color}`}
                >
                  {stat.value}
                </p>

                <p
                  className="mt-2 text-sm
                    font-medium text-muted"
                >
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Achievement cards */}
        <div
          className="grid gap-5
            md:grid-cols-2 xl:grid-cols-3"
        >
          {achievements.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.5,
                  delay: reduceMotion
                    ? 0
                    : index * 0.08,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -5 }
                }
                className="group relative
                  overflow-hidden rounded-2xl
                  border border-border bg-card
                  p-6 transition-colors
                  hover:border-primary/40"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none
                    absolute -right-12 -top-12
                    h-36 w-36 rounded-full
                    blur-3xl ${item.background}`}
                />

                <div className="relative">
                  <div
                    className={`mb-5 flex h-14
                      w-14 items-center
                      justify-center rounded-2xl
                      ${item.background}
                      ${item.color}`}
                  >
                    <Icon size={27} />
                  </div>

                  <h3
                    className="text-lg font-bold
                      text-foreground"
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`mt-2 text-sm
                      font-medium ${item.color}`}
                  >
                    {item.organization}
                  </p>

                  <p
                    className="mt-4 text-sm
                      leading-relaxed text-muted"
                  >
                    {item.description}
                  </p>

                  {item.dates.length > 0 && (
                    <div
                      className="mt-5 flex
                        flex-wrap gap-2
                        border-t border-border pt-5"
                    >
                      {item.dates.map((date) => (
                        <span
                          key={date}
                          className="inline-flex
                            items-center gap-1.5
                            rounded-lg border
                            border-border bg-surface
                            px-2.5 py-1.5 text-xs
                            font-medium text-muted"
                        >
                          <CalendarDays size={12} />
                          {date}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
