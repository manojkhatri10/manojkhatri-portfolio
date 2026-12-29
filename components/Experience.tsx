
"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  BriefcaseBusiness,
  GraduationCap,
  Building2,
  Users,
  Monitor,
  CalendarDays,
  MapPin,
  ChevronDown,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const experiences = [
  {
    id: "graduate-ta",
    icon: GraduationCap,
    company: "The University of Akron",
    team: "Department of Computer Science",
    role: "Graduate Teaching Assistant",
    period: "Starting January 2027",
    location: "Akron, Ohio",
    status: "Incoming",
    color: "text-purple-600 dark:text-purple-400",
    background: "bg-purple-500/10",
    summary:
      "Incoming graduate teaching assistant supporting undergraduate computer science education while pursuing a Master of Science in Computer Science.",
    achievements: [
      {
        title: "Teaching Preparation",
        description:
          "Preparing to support undergraduate programming instruction through teaching assistant training and observation of computer science laboratory sessions.",
        impact: "Teaching and instructional preparation",
        tags: [
          "Computer Science",
          "Programming",
          "Teaching",
        ],
      },
    ],
  },
  {
    id: "uarf",
    icon: Building2,
    company: "University of Akron Research Foundation",
    team: "Entrepreneurial Programs",
    role: "Entrepreneurial Programs Intern",
    period: "Apr 2025 – Dec 2026",
    location: "Akron, Ohio",
    status: "Completed",
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-500/10",
    summary:
      "Supported university-wide entrepreneurial initiatives including Starting Line, I-Corps, I-Pitch, and Spark Fund, helping early-stage founders develop and validate their business ideas.",
    achievements: [
      {
        title: "Startup Program Operations",
        description:
          "Coordinated entrepreneurship initiatives and supported startups through structured programming, mentorship workflows, and cohort management.",
        impact: "30+ startups supported per cohort",
        tags: [
          "Basecamp",
          "Program Coordination",
          "Operations",
        ],
      },
      {
        title: "Participant Data Management",
        description:
          "Maintained participant records and engagement trackers, supporting accurate reporting and program performance analysis using Excel and SharePoint.",
        impact: "80+ participants tracked per semester",
        tags: [
          "Microsoft Excel",
          "SharePoint",
          "Data Management",
        ],
      },
      {
        title: "Interview Review & Evaluation",
        description:
          "Reviewed and organized startup customer discovery interviews, contributing to program evaluation and documentation.",
        impact: "550+ interviews reviewed per cohort",
        tags: [
          "Interview Analysis",
          "Documentation",
          "Reporting",
        ],
      },
      {
        title: "Digital Process Improvement",
        description:
          "Supported the migration of entrepreneurship application forms from Weebly to Microsoft Forms and SharePoint, improving program application management.",
        impact: "Streamlined application workflows",
        tags: [
          "Microsoft Forms",
          "SharePoint",
          "Process Improvement",
        ],
      },
    ],
  },
  {
    id: "goodyear",
    icon: Users,
    company: "The University of Akron",
    team: "Goodyear Driving Opportunity Scholarship",
    role: "Peer Mentor",
    period: "Aug 2025 – Dec 2026",
    location: "Akron, Ohio",
    status: "Completed",
    color: "text-emerald-600 dark:text-emerald-400",
    background: "bg-emerald-500/10",
    summary:
      "Supported Goodyear Scholars through individualized academic mentorship, progress monitoring, and student development initiatives.",
    achievements: [
      {
        title: "Personalized Academic Mentorship",
        description:
          "Conducted individual mentoring sessions focused on academic goal setting, time management, study strategies, and student success.",
        impact: "Individualized student support",
        tags: [
          "Mentorship",
          "Academic Coaching",
          "Goal Setting",
        ],
      },
      {
        title: "Progress Tracking & Evaluation",
        description:
          "Monitored academic goals, documented mentoring sessions, and prepared progress evaluations to support scholar development.",
        impact: "Structured performance tracking",
        tags: [
          "Progress Monitoring",
          "Reporting",
          "Student Development",
        ],
      },
      {
        title: "Workshop & Program Support",
        description:
          "Collaborated with the Office of Academic and Retention Support to promote academic workshops, development programs, and scholar engagement.",
        impact: "Student engagement and collaboration",
        tags: [
          "Communication",
          "Collaboration",
          "Leadership",
        ],
      },
    ],
  },
  {
    id: "testing-center",
    icon: Monitor,
    company: "The University of Akron",
    team: "Computer-Based Testing Center",
    role: "Student Assistant",
    period: "Apr 2024 – Aug 2024",
    location: "Akron, Ohio",
    status: "Completed",
    color: "text-amber-600 dark:text-amber-400",
    background: "bg-amber-500/10",
    summary:
      "Supported computer-based testing operations by preparing workstations, maintaining testing readiness, and assisting with secure examination procedures.",
    achievements: [
      {
        title: "Computer Lab Readiness",
        description:
          "Prepared computer workstations and verified hardware readiness to support reliable computer-based examination sessions.",
        impact: "50+ computers prepared",
        tags: [
          "Hardware",
          "IT Support",
          "Troubleshooting",
        ],
      },
      {
        title: "Testing Operations",
        description:
          "Assisted with testing center operations and the secure handling of examination materials.",
        impact: "Reliable testing environment",
        tags: [
          "Technical Support",
          "Operations",
          "Attention to Detail",
        ],
      },
    ],
  },
];

export default function Experience() {
  const reduceMotion = useReducedMotion();

  const [expanded, setExpanded] = useState<string[]>([
    "uarf",
  ]);

  const toggleExperience = (id: string) => {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden
        bg-background py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -left-40 top-20 h-96 w-96 rounded-full
          bg-blue-500/5 blur-[120px]"
      />

      <div
        className="relative mx-auto max-w-6xl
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
            <BriefcaseBusiness size={15} />
            03 / EXPERIENCE
          </span>

          <h2
            id="experience-heading"
            className="mb-5 text-4xl font-bold
              tracking-tight text-foreground
              sm:text-5xl lg:text-6xl"
          >
            Experience That{" "}
            <span className="gradient-text">
              Matters.
            </span>
          </h2>

          <p
            className="mx-auto max-w-2xl
              text-base leading-relaxed
              text-muted sm:text-lg"
          >
            Professional growth through meaningful
            work, technical problem-solving,
            collaboration, and student leadership.
          </p>
        </motion.div>

        {/* Experience timeline */}
        <div className="relative space-y-8">
          <div
            aria-hidden="true"
            className="absolute bottom-12
              left-6 top-8 hidden w-px
              bg-linear-to-b from-purple-500/50
              via-blue-500/30 to-transparent
              sm:block"
          />

          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            const isExpanded = expanded.includes(exp.id);

            return (
              <motion.article
                key={exp.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                transition={{
                  duration: 0.5,
                  delay: reduceMotion
                    ? 0
                    : index * 0.08,
                }}
                className="relative flex
                  items-start gap-5"
              >
                {/* Timeline icon */}
                <div
                  className={`relative z-10 hidden
                    h-12 w-12 shrink-0
                    items-center justify-center
                    rounded-xl border border-border
                    bg-card sm:flex ${exp.color}`}
                >
                  <Icon size={23} />
                </div>

                {/* Experience card */}
                <div
                  className="min-w-0 flex-1
                    overflow-hidden rounded-3xl
                    border border-border bg-card
                    transition-colors
                    hover:border-primary/30"
                >
                  <div className="p-6 sm:p-8">
                    <div
                      className="flex flex-col gap-5
                        lg:flex-row lg:items-start
                        lg:justify-between"
                    >
                      <div className="flex gap-4">
                        <div
                          className={`flex h-12 w-12
                            shrink-0 items-center
                            justify-center rounded-xl
                            sm:hidden
                            ${exp.background}
                            ${exp.color}`}
                        >
                          <Icon size={23} />
                        </div>

                        <div className="min-w-0">
                          <span
                            className={`mb-3 inline-flex
                              rounded-full px-3 py-1
                              text-xs font-semibold
                              ${
                                exp.status === "Incoming"
                                  ? "bg-purple-500/10 text-purple-600 dark:text-purple-400"
                                  : "bg-surface text-muted"
                              }`}
                          >
                            {exp.status}
                          </span>

                          <h3
                            className="text-xl
                              font-bold text-foreground
                              sm:text-2xl"
                          >
                            {exp.role}
                          </h3>

                          <p
                            className={`mt-2
                              font-semibold ${exp.color}`}
                          >
                            {exp.company}
                          </p>

                          <p
                            className="mt-1 text-sm
                              text-muted"
                          >
                            {exp.team}
                          </p>
                        </div>
                      </div>

                      <div
                        className="space-y-2
                          text-sm text-muted"
                      >
                        <div
                          className="flex items-center
                            gap-2"
                        >
                          <CalendarDays
                            size={16}
                            className="shrink-0"
                          />
                          {exp.period}
                        </div>

                        <div
                          className="flex items-center
                            gap-2"
                        >
                          <MapPin size={16} />
                          {exp.location}
                        </div>
                      </div>
                    </div>

                    <p
                      className="mt-6 leading-relaxed
                        text-muted"
                    >
                      {exp.summary}
                    </p>
                  </div>

                  {/* Expandable accomplishments */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={`details-${exp.id}`}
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
                          duration: reduceMotion
                            ? 0
                            : 0.3,
                        }}
                        className="overflow-hidden"
                      >
                        <div
                          className="grid gap-4
                            px-6 pb-6 sm:grid-cols-2
                            sm:px-8 sm:pb-8"
                        >
                          {exp.achievements.map(
                            (achievement) => (
                              <div
                                key={achievement.title}
                                className="group
                                  rounded-2xl border
                                  border-border
                                  bg-surface/50 p-5
                                  transition-colors
                                  hover:border-primary/30"
                              >
                                <div
                                  className="mb-3 flex
                                    items-start
                                    justify-between gap-3"
                                >
                                  <h4
                                    className="font-bold
                                      text-foreground"
                                  >
                                    {achievement.title}
                                  </h4>

                                  <ArrowUpRight
                                    aria-hidden="true"
                                    size={18}
                                    className="shrink-0
                                      text-muted
                                      group-hover:text-primary"
                                  />
                                </div>

                                <p
                                  className="text-sm
                                    leading-relaxed
                                    text-muted"
                                >
                                  {achievement.description}
                                </p>

                                <div
                                  className="mt-4 flex
                                    flex-wrap gap-2"
                                >
                                  {achievement.tags.map(
                                    (tag) => (
                                      <span
                                        key={tag}
                                        className="rounded-md
                                          bg-primary/10
                                          px-2.5 py-1
                                          text-xs
                                          font-medium
                                          text-primary"
                                      >
                                        {tag}
                                      </span>
                                    )
                                  )}
                                </div>

                                <div
                                  className="mt-4 flex
                                    items-start gap-2
                                    border-t border-border
                                    pt-4 text-sm
                                    font-semibold
                                    text-emerald-700
                                    dark:text-emerald-400"
                                >
                                  <TrendingUp
                                    size={17}
                                    className="shrink-0"
                                  />
                                  {achievement.impact}
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Expand/collapse button */}
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`details-${exp.id}`}
                    onClick={() =>
                      toggleExperience(exp.id)
                    }
                    className="flex w-full
                      items-center justify-center
                      gap-2 border-t border-border
                      bg-surface/40 px-5 py-4
                      text-sm font-semibold text-muted
                      transition-colors
                      hover:bg-surface
                      hover:text-primary"
                  >
                    {isExpanded
                      ? "Show less"
                      : "View experience details"}

                    <motion.span
                      animate={{
                        rotate: isExpanded ? 180 : 0,
                      }}
                      transition={{
                        duration: reduceMotion
                          ? 0
                          : 0.2,
                      }}
                    >
                      <ChevronDown size={17} />
                    </motion.span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
