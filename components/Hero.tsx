
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";

import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  ArrowDown,
  ArrowUpRight,
  Download,
  Code2,
  Database,
  BrainCircuit,
  Terminal,
  GraduationCap,
} from "lucide-react";

const roles = [
  "Software Developer",
  "Data Engineering Enthusiast",
  "AI/ML Enthusiast",
  "Computer Science Graduate",
];

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/manojkhatri10",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/manojkhatri10/",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:khatri.manoj107@gmail.com",
    label: "Email",
  },
];

const floatingIcons = [
  {
    icon: Code2,
    label: "Software Development",
    position: "-left-4 top-8 sm:-left-8",
    color: "text-blue-600 dark:text-blue-400",
    delay: 0,
  },
  {
    icon: Database,
    label: "Data Engineering",
    position: "-right-4 top-12 sm:-right-8",
    color: "text-purple-600 dark:text-purple-400",
    delay: 0.8,
  },
  {
    icon: BrainCircuit,
    label: "Artificial Intelligence",
    position: "-right-4 bottom-10 sm:-right-8",
    color: "text-pink-600 dark:text-pink-400",
    delay: 1.6,
  },
  {
    icon: Terminal,
    label: "Programming",
    position: "-left-4 bottom-8 sm:-left-8",
    color: "text-emerald-600 dark:text-emerald-400",
    delay: 2.4,
  },
];

function TypingEffect() {
  const reduceMotion = useReducedMotion();

  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;

    const currentRole = roles[roleIndex];

    let delay = deleting ? 35 : 75;

    if (!deleting && text === currentRole) {
      delay = 1800;
    }

    if (deleting && text === "") {
      delay = 300;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && text === currentRole) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setRoleIndex((previous) => (
          (previous + 1) % roles.length
        ));
      } else {
        setText(
          currentRole.slice(
            0,
            text.length + (deleting ? -1 : 1)
          )
        );
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, roleIndex, reduceMotion]);

  return (
    <div className="min-h-[4.5rem] sm:min-h-[3rem]">
      <span className="sr-only">
        Software Development, Data Engineering,
        and Artificial Intelligence
      </span>

      <span
        aria-hidden="true"
        className="gradient-text font-bold"
      >
        {reduceMotion ? roles[0] : text}

        {!reduceMotion && (
          <span className="animate-blink ml-1 text-primary">
            |
          </span>
        )}
      </span>
    </div>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  const spotlight = useMotionTemplate`
    radial-gradient(
      500px circle at ${mouseX}px ${mouseY}px,
      rgba(99, 102, 241, 0.12),
      transparent 80%
    )
  `;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center
        overflow-hidden bg-background
        pb-24 pt-32 lg:py-32"
      onPointerMove={(event) => {
        if (
          reduceMotion ||
          event.pointerType !== "mouse"
        ) return;

        const rect =
          event.currentTarget.getBoundingClientRect();

        mouseX.set(event.clientX - rect.left);
        mouseY.set(event.clientY - rect.top);
      }}
      onPointerLeave={() => {
        mouseX.set(-500);
        mouseY.set(-500);
      }}
    >
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none
          absolute inset-0"
      />

      {/* Interactive spotlight */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight }}
        />
      )}

      {/* Ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -left-32 top-0 h-96 w-96 rounded-full
          bg-blue-500/10 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -right-32 bottom-0 h-96 w-96 rounded-full
          bg-purple-500/10 blur-[120px]"
      />

      <div
        className="relative z-10 mx-auto grid w-full
          max-w-7xl items-center gap-16 px-6
          sm:px-10 lg:grid-cols-[1.2fr_1fr]
          lg:gap-12 lg:px-16"
      >
        {/* Introduction */}
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 25 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6 text-center lg:text-left"
        >
          {/* Availability badge */}
          <div
            className="inline-flex items-center gap-2
              rounded-full border border-emerald-500/25
              bg-emerald-500/10 px-4 py-2 text-sm
              font-medium text-emerald-700
              dark:text-emerald-400"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span
                className="absolute inline-flex h-full
                  w-full animate-ping rounded-full
                  bg-emerald-500 opacity-60"
              />
              <span
                className="relative inline-flex h-2.5
                  w-2.5 rounded-full bg-emerald-500"
              />
            </span>

            Seeking Summer 2027 Internships
          </div>

          <div>
            <p
              className="mb-3 text-sm font-semibold
                uppercase tracking-[0.25em] text-muted"
            >
              Hello, I&apos;m
            </p>

            <h1
              className="text-5xl font-extrabold
                leading-tight tracking-tight
                text-foreground sm:text-6xl
                xl:text-7xl"
            >
              Manoj{" "}
              <span className="gradient-text">
                Khatri.
              </span>
            </h1>
          </div>

          {/* Animated professional titles */}
          <div className="text-xl sm:text-2xl xl:text-3xl">
            <TypingEffect />
          </div>

          {/* Academic identity */}
          <div
            className="flex items-start justify-center
              gap-3 lg:justify-start"
          >
            <GraduationCap
              className="mt-1 h-6 w-6 shrink-0 text-primary"
            />

            <div className="text-left">
              <p className="font-semibold text-foreground">
                Incoming M.S. Computer Science Student
              </p>

              <p className="text-sm text-muted">
                Incoming Graduate Teaching Assistant
              </p>

              <p className="text-sm text-primary">
                The University of Akron
              </p>
            </div>
          </div>

          {/* Professional summary */}
          <p
            className="mx-auto max-w-xl text-base
              leading-relaxed text-muted sm:text-lg
              lg:mx-0"
          >
            Computer Science graduate with a minor in
            Applied Mathematics, passionate about
            building practical software, working with
            data, and exploring intelligent systems
            that solve real-world problems.
          </p>

          {/* Location */}
          <div
            className="flex items-center justify-center
              gap-2 text-sm text-muted lg:justify-start"
          >
            <MapPin size={17} className="text-primary" />
            Akron, Ohio, United States
          </div>

          {/* Action buttons */}
          <div
            className="flex flex-wrap justify-center
              gap-3 pt-2 lg:justify-start"
          >
            <motion.a
              href="#projects"
              whileHover={
                reduceMotion ? undefined : { y: -3 }
              }
              whileTap={
                reduceMotion ? undefined : { scale: 0.97 }
              }
              className="group inline-flex items-center
                gap-2 rounded-xl bg-blue-600 px-6 py-3.5
                font-semibold text-white shadow-lg
                shadow-blue-600/20 transition-colors
                hover:bg-blue-700"
            >
              Explore Projects

              <ArrowUpRight
                size={18}
                className="transition-transform
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5"
              />
            </motion.a>

            <motion.a
              href="/Manoj_Khatri_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={
                reduceMotion ? undefined : { y: -3 }
              }
              whileTap={
                reduceMotion ? undefined : { scale: 0.97 }
              }
              className="inline-flex items-center gap-2
                rounded-xl border border-border bg-card
                px-6 py-3.5 font-semibold text-foreground
                transition-colors hover:border-primary"
            >
              <Download size={18} />
              View Resume
            </motion.a>
          </div>

          {/* Social links */}
          <div
            className="flex items-center justify-center
              gap-3 pt-2 lg:justify-start"
          >
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={
                  href.startsWith("https") ? "_blank" : undefined
                }
                rel={
                  href.startsWith("https")
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={label}
                title={label}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -4, scale: 1.08 }
                }
                whileTap={
                  reduceMotion ? undefined : { scale: 0.95 }
                }
                className="flex h-12 w-12 items-center
                  justify-center rounded-xl border
                  border-border bg-card text-muted
                  transition-colors hover:border-primary
                  hover:text-primary"
              >
                <Icon size={21} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Profile photo */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.9 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[380px]"
        >
          <div className="relative mx-5 sm:mx-0">
            {/* Decorative outer ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-full
                border border-dashed border-primary/25"
            />

            {/* Animated gradient border */}
            <div
              className="relative aspect-square
                overflow-hidden rounded-full p-[4px]
                shadow-2xl shadow-purple-500/15"
            >
              <div
                aria-hidden="true"
                className="animate-gradient-rotate
                  absolute -inset-1/2
                  bg-[conic-gradient(#3b82f6,#8b5cf6,#ec4899,#3b82f6)]"
              />

              <div
                className="relative h-full w-full
                  overflow-hidden rounded-full
                  border-[6px] border-background bg-card"
              >
                <Image
                  src="/Manoj.jpg"
                  alt="Professional portrait of Manoj Khatri"
                  fill
                  sizes="(max-width: 640px) 80vw, 380px"
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>

            {/* Floating technology icons */}
            {floatingIcons.map(
              ({
                icon: Icon,
                label,
                position,
                color,
                delay,
              }) => (
                <motion.div
                  key={label}
                  aria-hidden="true"
                  title={label}
                  animate={
                    reduceMotion
                      ? { y: 0 }
                      : { y: [0, -10, 0] }
                  }
                  transition={{
                    duration: 3.5,
                    repeat: reduceMotion ? 0 : Infinity,
                    delay,
                    ease: "easeInOut",
                  }}
                  className={`glass-card absolute
                    ${position} ${color}
                    flex h-14 w-14 items-center
                    justify-center rounded-2xl
                    shadow-xl sm:h-16 sm:w-16`}
                >
                  <Icon size={28} />
                </motion.div>
              )
            )}
          </div>

          {/* Photo caption */}
          <div
            className="mx-auto mt-10 w-fit rounded-full
              border border-border bg-card px-5 py-2
              text-center text-sm font-medium text-muted
              shadow-sm"
          >
            <span
              className="mr-2 inline-block h-2 w-2
                rounded-full bg-emerald-500"
            />
            Always learning. Always building.
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={
          reduceMotion ? { y: 0 } : { y: [0, 7, 0] }
        }
        transition={{
          duration: 2,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-6 left-1/2 z-10
          flex -translate-x-1/2 flex-col items-center
          gap-2 text-muted transition-colors
          hover:text-primary"
      >
        <span
          className="text-[10px] font-medium
            uppercase tracking-[0.2em]"
        >
          Scroll to explore
        </span>

        <ArrowDown size={19} />
      </motion.a>
    </section>
  );
}
