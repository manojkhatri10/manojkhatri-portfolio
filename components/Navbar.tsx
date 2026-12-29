
"use client";

import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Menu,
  X,
  ArrowUpRight,
  Download,
} from "lucide-react";

import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Achievements", href: "#achievements" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] =
    useState("home");

  const reduceMotion = useReducedMotion();

  // Track scrolling and the currently visible section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 150;

      let currentSection = "home";

      for (const link of navLinks) {
        const section = document.getElementById(
          link.href.substring(1)
        );

        if (!section) continue;

        const sectionTop =
          section.getBoundingClientRect().top +
          window.scrollY;

        if (scrollPosition >= sectionTop) {
          currentSection = section.id;
        }
      }

      // Highlight Contact at the bottom of the page
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 20
      ) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );
    };
  }, []);

  // Close the mobile menu when Escape is pressed
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 1280px)"
    );

    const handleChange = () => {
      if (mediaQuery.matches) {
        setMenuOpen(false);
      }
    };

    mediaQuery.addEventListener(
      "change",
      handleChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleChange
      );
    };
  }, []);

  return (
    <motion.header
      initial={
        reduceMotion ? false : { y: -80, opacity: 0 }
      }
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed inset-x-0 top-0 z-50
        transition-all duration-300
        ${
          scrolled || menuOpen
            ? "border-b border-border bg-background/85 shadow-sm backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl
          items-center justify-between px-6
          sm:px-10 xl:px-12"
      >
        {/* Personal branding */}
        <motion.a
          href="#home"
          aria-label="Manoj Khatri - Home"
          onClick={() => setMenuOpen(false)}
          whileHover={
            reduceMotion
              ? undefined
              : { scale: 1.05 }
          }
          whileTap={
            reduceMotion
              ? undefined
              : { scale: 0.95 }
          }
          className="flex shrink-0 items-center gap-3"
        >
          <div
            className="flex h-11 w-11 items-center
              justify-center rounded-xl
              bg-gradient-to-br from-blue-600
              to-purple-600 text-lg font-extrabold
              text-white shadow-lg
              shadow-purple-500/20"
          >
            MK
          </div>

          <div className="hidden sm:block">
            <p
              className="text-sm font-bold
                leading-tight text-foreground"
            >
              Manoj Khatri
            </p>

            <p className="text-xs text-muted">
              Developer Portfolio
            </p>
          </div>
        </motion.a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => {
            const isActive =
              activeSection === link.href.substring(1);

            return (
              <a
                key={link.name}
                href={link.href}
                aria-current={
                  isActive ? "location" : undefined
                }
                className={`relative rounded-lg
                  px-3 py-2 text-sm font-medium
                  transition-colors
                  ${
                    isActive
                      ? "text-primary"
                      : "text-muted hover:text-foreground"
                  }`}
              >
                {link.name}

                {isActive && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }
                    }
                    className="absolute inset-x-3
                      -bottom-1 h-0.5 rounded-full
                      bg-gradient-to-r from-blue-500
                      to-purple-500"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right-side controls */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {/* Desktop resume button */}
          <motion.a
            href="/Manoj_Khatri_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={
              reduceMotion
                ? undefined
                : { y: -2 }
            }
            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.96 }
            }
            className="hidden items-center gap-2
              rounded-xl bg-blue-600 px-4 py-2.5
              text-sm font-semibold text-white
              shadow-md shadow-blue-600/15
              transition-colors hover:bg-blue-700
              xl:inline-flex"
          >
            Resume
            <ArrowUpRight size={16} />
          </motion.a>

          {/* Mobile menu button */}
          <motion.button
            type="button"
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.9 }
            }
            className="flex h-10 w-10 items-center
              justify-center rounded-xl border
              border-border bg-card text-foreground
              transition-colors hover:text-primary
              xl:hidden"
          >
            <AnimatePresence
              mode="wait"
              initial={false}
            >
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={
                  reduceMotion
                    ? false
                    : { rotate: -90, opacity: 0 }
                }
                animate={{ rotate: 0, opacity: 1 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { rotate: 90, opacity: 0 }
                }
                transition={{
                  duration: reduceMotion ? 0 : 0.15,
                }}
              >
                {menuOpen ? (
                  <X size={22} />
                ) : (
                  <Menu size={22} />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </nav>

      {/* Animated mobile navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={
              reduceMotion
                ? false
                : { height: 0, opacity: 0 }
            }
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.3,
            }}
            className="overflow-hidden border-t
              border-border bg-background
              xl:hidden"
          >
            <div
              className="mx-auto max-h-[calc(100dvh-80px)]
                max-w-7xl space-y-2 overflow-y-auto
                px-6 pb-6 pt-4 sm:px-10"
            >
              {navLinks.map((link, index) => {
                const isActive =
                  activeSection ===
                  link.href.substring(1);

                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    aria-current={
                      isActive
                        ? "location"
                        : undefined
                    }
                    onClick={() => setMenuOpen(false)}
                    initial={
                      reduceMotion
                        ? false
                        : { x: -15, opacity: 0 }
                    }
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      delay: reduceMotion
                        ? 0
                        : index * 0.04,
                    }}
                    className={`flex items-center
                      justify-between rounded-xl
                      px-4 py-3 text-sm font-medium
                      transition-colors
                      ${
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-muted hover:bg-surface hover:text-foreground"
                      }`}
                  >
                    {link.name}

                    <ArrowUpRight size={16} />
                  </motion.a>
                );
              })}

              <div className="pt-3">
                <a
                  href="/Manoj_Khatri_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center
                    justify-center gap-2 rounded-xl
                    bg-blue-600 px-4 py-3.5
                    text-sm font-semibold text-white
                    transition-colors hover:bg-blue-700"
                >
                  <Download size={18} />
                  View Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
