
"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Code2,
  Database,
  BrainCircuit,
  Users,
  UserRound,
  MapPin,
  ArrowUpRight,
  Sparkles,
  Target,
} from "lucide-react";

const interests = [
  {
    icon: Code2,
    title: "Software Engineering",
    description:
      "Building maintainable web applications, backend systems, and APIs using modern development technologies.",
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-500/10",
    gradient: "from-blue-500/15 to-transparent",
  },
  {
    icon: Database,
    title: "Data & Analytics",
    description:
      "Exploring relational and NoSQL databases, applied statistics, data modeling, and data-driven solutions.",
    color: "text-purple-600 dark:text-purple-400",
    background: "bg-purple-500/10",
    gradient: "from-purple-500/15 to-transparent",
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Developing my knowledge of machine learning, computer vision, and intelligent software systems.",
    color: "text-pink-600 dark:text-pink-400",
    background: "bg-pink-500/10",
    gradient: "from-pink-500/15 to-transparent",
  },
  {
    icon: Users,
    title: "Teaching & Leadership",
    description:
      "Supporting student success through mentorship, collaboration, technical learning, and knowledge sharing.",
    color: "text-emerald-600 dark:text-emerald-400",
    background: "bg-emerald-500/10",
    gradient: "from-emerald-500/15 to-transparent",
  },
];

const quickFacts = [
  {
    value: "B.S.",
    label: "Computer Science",
  },
  {
    value: "M.S.",
    label: "Incoming Graduate Student",
  },
  {
    value: "2027",
    label: "Summer Internship Search",
  },
];

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden
        bg-background py-24 sm:py-32"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -left-40 top-20 h-96 w-96 rounded-full
          bg-blue-500/5 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -right-40 bottom-0 h-96 w-96 rounded-full
          bg-purple-500/5 blur-[120px]"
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
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center sm:mb-20"
        >
          <span
            className="mb-4 inline-flex items-center
              gap-2 rounded-full border border-primary/20
              bg-primary/5 px-4 py-2 text-xs
              font-semibold tracking-widest text-primary"
          >
            <UserRound size={14} />
            01 / ABOUT ME
          </span>

          <h2
            id="about-heading"
            className="mb-5 text-4xl font-bold
              tracking-tight text-foreground
              sm:text-5xl lg:text-6xl"
          >
            Beyond the{" "}
            <span className="gradient-text">
              Code.
            </span>
          </h2>

          <p
            className="mx-auto max-w-2xl
              text-base leading-relaxed
              text-muted sm:text-lg"
          >
            Curiosity, creativity, and continuous
            learning drive everything I build.
          </p>
        </motion.div>

        {/* Biography and interests */}
        <div
          className="grid items-stretch
            gap-8 lg:grid-cols-2"
        >
          {/* Biography */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -25 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden
              rounded-3xl border border-border
              bg-card p-7 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="absolute -right-20
                -top-20 h-56 w-56 rounded-full
                bg-purple-500/10 blur-3xl"
            />

            <div className="relative space-y-6">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12
                    items-center justify-center
                    rounded-xl bg-primary/10
                    text-primary"
                >
                  <Sparkles size={23} />
                </div>

                <h3
                  className="text-2xl font-bold
                    text-foreground"
                >
                  My Story
                </h3>
              </div>

              <p className="leading-relaxed text-muted">
                I&apos;m a{" "}
                <span className="font-semibold text-foreground">
                  Computer Science graduate
                </span>{" "}
                with a minor in Applied Mathematics
                from The University of Akron, where
                I was also part of the Williams
                Honors College.
              </p>

              <p className="leading-relaxed text-muted">
                My academic journey has given me
                hands-on experience in software
                development, algorithms, databases,
                and mathematical problem-solving.
                I enjoy transforming complex ideas
                into practical, user-focused
                applications.
              </p>

              <p className="leading-relaxed text-muted">
                I am continuing my education through
                a Master of Science in Computer
                Science and preparing to begin my
                role as a Graduate Teaching Assistant.
                My interests lie at the intersection
                of software engineering, data,
                and artificial intelligence.
              </p>

              <p className="leading-relaxed text-muted">
                Beyond programming, my experience
                in entrepreneurial programs and
                peer mentorship has strengthened
                my communication, collaboration,
                and organizational skills.
              </p>

              <div
                className="flex items-center gap-2
                  border-t border-border pt-5
                  text-sm text-muted"
              >
                <MapPin
                  size={18}
                  className="text-primary"
                />
                Based in Akron, Ohio, United States
              </div>
            </div>
          </motion.div>

          {/* Interactive interest cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {interests.map((item, index) => {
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
                      : index * 0.1,
                  }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -6 }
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
                      absolute inset-0
                      bg-linear-to-br ${item.gradient}
                      opacity-0 transition-opacity
                      duration-500
                      group-hover:opacity-100`}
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
                      className="mb-3 text-lg
                        font-bold text-foreground"
                    >
                      {item.title}
                    </h3>

                    <p
                      className="text-sm
                        leading-relaxed text-muted"
                    >
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Academic quick facts */}
        <div
          className="mt-8 grid grid-cols-1
            gap-4 sm:grid-cols-3"
        >
          {quickFacts.map((fact, index) => (
            <motion.div
              key={fact.label}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: reduceMotion
                  ? 0
                  : index * 0.1,
              }}
              className="rounded-2xl border
                border-border bg-card p-6
                text-center"
            >
              <p
                className="gradient-text text-4xl
                  font-extrabold"
              >
                {fact.value}
              </p>

              <p
                className="mt-2 text-sm
                  font-medium text-muted"
              >
                {fact.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Career direction */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-8 overflow-hidden
            rounded-3xl border border-primary/20
            bg-linear-to-br from-blue-500/10
            via-purple-500/5 to-transparent
            p-7 sm:p-10"
        >
          <div
            className="flex flex-col gap-6
              md:flex-row md:items-center
              md:justify-between"
          >
            <div className="max-w-2xl">
              <div
                className="mb-3 flex items-center
                  gap-2 text-primary"
              >
                <Target size={22} />

                <span
                  className="text-sm font-semibold
                    uppercase tracking-widest"
                >
                  What&apos;s Next?
                </span>
              </div>

              <h3
                className="mb-3 text-2xl
                  font-bold text-foreground"
              >
                Turning knowledge into impact.
              </h3>

              <p className="leading-relaxed text-muted">
                I&apos;m seeking Summer 2027
                internship opportunities in software
                engineering, data engineering, and
                AI/ML where I can contribute,
                collaborate, and continue growing
                as an engineer.
              </p>
            </div>

            <motion.a
              href="#contact"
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
              className="inline-flex shrink-0
                items-center justify-center gap-2
                rounded-xl bg-blue-600 px-6 py-3.5
                font-semibold text-white
                transition-colors hover:bg-blue-700"
            >
              Let&apos;s Connect
              <ArrowUpRight size={18} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
