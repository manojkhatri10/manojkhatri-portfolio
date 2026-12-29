
"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Github,
  Linkedin,
  Mail,
  ArrowUp,
  ArrowUpRight,
  Heart,
  Code2,
  MapPin,
  FileText,
} from "lucide-react";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Achievements", href: "#achievements" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/manojkhatri10",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/manojkhatri10/",
    icon: Linkedin,
  },
  {
    name: "Email",
    href: "mailto:khatri.manoj107@gmail.com",
    icon: Mail,
  },
];

const technologies = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Motion",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const reduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer
      className="relative overflow-hidden
        border-t border-border bg-card"
    >
      {/* Decorative gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0
          h-px bg-linear-to-r
          from-transparent via-primary/60
          to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -left-40 bottom-0 h-80 w-80
          rounded-full bg-blue-500/5
          blur-[100px]"
      />

      <div
        className="relative mx-auto max-w-7xl
          px-6 sm:px-10 lg:px-16"
      >
        {/* Main footer */}
        <div
          className="grid gap-12 py-14
            md:grid-cols-2 lg:grid-cols-4
            lg:gap-10 lg:py-16"
        >
          {/* Personal branding */}
          <div className="md:col-span-2 lg:col-span-2">
            <a
              href="#home"
              aria-label="Manoj Khatri home"
              className="inline-flex items-center gap-3"
            >
              <motion.div
                whileHover={
                  reduceMotion
                    ? undefined
                    : { scale: 1.08, rotate: -5 }
                }
                className="flex h-12 w-12
                  items-center justify-center
                  rounded-xl bg-linear-to-br
                  from-blue-600 to-purple-600
                  text-lg font-extrabold
                  text-white shadow-lg
                  shadow-purple-500/15"
              >
                MK
              </motion.div>

              <div>
                <p
                  className="text-lg font-bold
                    text-foreground"
                >
                  Manoj Khatri
                </p>

                <p className="text-xs text-muted">
                  Developer Portfolio
                </p>
              </div>
            </a>

            <p
              className="mt-5 max-w-md
                text-sm leading-relaxed
                text-muted"
            >
              Computer Science graduate and
              incoming master&apos;s student
              passionate about software engineering,
              data, and artificial intelligence.
              Always learning, building, and
              exploring new possibilities.
            </p>

            <div
              className="mt-5 flex items-center
                gap-2 text-sm text-muted"
            >
              <MapPin
                size={16}
                className="shrink-0 text-primary"
              />

              Akron, Ohio, United States
            </div>

            {/* Availability */}
            <div
              className="mt-5 inline-flex
                items-center gap-2 rounded-full
                border border-emerald-500/20
                bg-emerald-500/10 px-3 py-1.5
                text-xs font-semibold
                text-emerald-700
                dark:text-emerald-400"
            >
              <span
                className="h-2 w-2 rounded-full
                  bg-emerald-500"
              />

              Seeking Summer 2027 Internships
            </div>

            {/* Social links */}
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target={
                      social.name === "Email"
                        ? undefined
                        : "_blank"
                    }
                    rel={
                      social.name === "Email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={social.name}
                    title={social.name}
                    whileHover={
                      reduceMotion
                        ? undefined
                        : { y: -4 }
                    }
                    whileTap={
                      reduceMotion
                        ? undefined
                        : { scale: 0.95 }
                    }
                    className="flex h-11 w-11
                      items-center justify-center
                      rounded-xl border
                      border-border bg-surface
                      text-muted transition-colors
                      hover:border-primary/40
                      hover:text-primary"
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3
              className="mb-5 text-sm font-bold
                uppercase tracking-wider
                text-foreground"
            >
              Quick Links
            </h3>

            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {navigation.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group inline-flex
                        items-center gap-2
                        text-sm text-muted
                        transition-colors
                        hover:text-primary"
                    >
                      {link.name}

                      <ArrowUpRight
                        size={13}
                        className="opacity-0
                          transition-opacity
                          group-hover:opacity-100
                          group-focus-visible:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Professional resources */}
          <div>
            <h3
              className="mb-5 text-sm font-bold
                uppercase tracking-wider
                text-foreground"
            >
              Resources
            </h3>

            <div className="space-y-4">
              <a
                href="/Manoj_Khatri_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center
                  gap-2 text-sm text-muted
                  transition-colors
                  hover:text-primary"
              >
                <FileText size={16} />
                View Resume
                <ArrowUpRight size={13} />
              </a>

              <a
                href="https://github.com/manojkhatri10/manojkhatri-portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center
                  gap-2 text-sm text-muted
                  transition-colors
                  hover:text-primary"
              >
                <Code2 size={16} />
                Portfolio Source
                <ArrowUpRight size={13} />
              </a>

              <a
                href="#contact"
                className="group flex items-center
                  gap-2 text-sm text-muted
                  transition-colors
                  hover:text-primary"
              >
                <Mail size={16} />
                Contact Me
                <ArrowUpRight size={13} />
              </a>
            </div>

            {/* Technology stack */}
            <h3
              className="mb-4 mt-8
                text-sm font-bold uppercase
                tracking-wider text-foreground"
            >
              Built With
            </h3>

            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border
                    border-border bg-surface
                    px-2.5 py-1.5 text-xs
                    font-medium text-muted"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div
          className="flex flex-col items-center
            justify-between gap-5
            border-t border-border py-6
            md:flex-row"
        >
          <p className="text-center text-xs text-muted">
            © {currentYear} Manoj Khatri.
            All rights reserved.
          </p>

          <div
            className="flex items-center
              gap-1.5 text-xs text-muted"
          >
            Designed &amp; developed with

            <motion.span
              animate={
                reduceMotion
                  ? undefined
                  : { scale: [1, 1.2, 1] }
              }
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            >
              <Heart
                size={15}
                className="fill-red-500
                  text-red-500"
                aria-label="love"
              />
            </motion.span>

            by Manoj Khatri
          </div>

          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            whileHover={
              reduceMotion
                ? undefined
                : { y: -3 }
            }
            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.95 }
            }
            className="inline-flex items-center
              gap-2 rounded-xl border
              border-border bg-surface
              px-4 py-2 text-xs
              font-semibold text-foreground
              transition-colors
              hover:border-primary/40
              hover:text-primary"
          >
            Back to Top
            <ArrowUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
