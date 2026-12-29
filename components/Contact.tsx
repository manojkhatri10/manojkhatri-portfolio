
"use client";

import { useState, useEffect } from "react";
import type { FormEvent } from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  FileText,
  Download,
  MessageSquare,
  BriefcaseBusiness,
  ExternalLink,
} from "lucide-react";

const EMAIL = "khatri.manoj107@gmail.com";

const contactLinks = [
  {
    label: "Email",
    value: EMAIL,
    description: "Reach out directly",
    href: `mailto:${EMAIL}`,
    icon: Mail,
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-500/10",
  },
  {
    label: "LinkedIn",
    value: "Connect with me",
    description: "Professional networking",
    href: "https://www.linkedin.com/in/manojkhatri10/",
    icon: Linkedin,
    color: "text-sky-600 dark:text-sky-400",
    background: "bg-sky-500/10",
  },
  {
    label: "GitHub",
    value: "Explore my repositories",
    description: "Projects and source code",
    href: "https://github.com/manojkhatri10",
    icon: Github,
    color: "text-purple-600 dark:text-purple-400",
    background: "bg-purple-500/10",
  },
];

const subjects = [
  "Internship Opportunity",
  "Full-Time Opportunity",
  "Project Collaboration",
  "Professional Networking",
  "Research Opportunity",
  "Other",
];

const inputClass =
  "w-full rounded-xl border border-border " +
  "bg-surface px-4 py-3 text-sm " +
  "text-foreground placeholder:text-muted/70 " +
  "transition-colors focus:border-primary " +
  "focus:outline-none focus:ring-2 " +
  "focus:ring-primary/20";

export default function Contact() {
  const reduceMotion = useReducedMotion();

  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Internship Opportunity",
    message: "",
  });

  useEffect(() => {
    if (!copied && !copyError) return;

    const timer = window.setTimeout(() => {
      setCopied(false);
      setCopyError(false);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [copied, copyError]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `${formData.subject} | ${formData.name.trim()}`
    );

    const body = encodeURIComponent(
      `Hello Manoj,\n\n` +
        `${formData.message.trim()}\n\n` +
        `Best regards,\n` +
        `${formData.name.trim()}\n` +
        `${formData.email.trim()}`
    );

    window.location.href =
      `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    setDraftOpened(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden
        bg-background py-24 sm:py-32"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -left-40 top-20 h-96 w-96
          rounded-full bg-blue-500/5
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
            <MessageSquare size={15} />
            07 / CONTACT
          </span>

          <h2
            id="contact-heading"
            className="mb-5 text-4xl font-bold
              tracking-tight text-foreground
              sm:text-5xl lg:text-6xl"
          >
            Let&apos;s Build{" "}
            <span className="gradient-text">
              Something.
            </span>
          </h2>

          <p
            className="mx-auto max-w-2xl
              text-base leading-relaxed
              text-muted sm:text-lg"
          >
            Have an exciting opportunity,
            an interesting project, or simply
            want to connect? I would love
            to hear from you.
          </p>

          {/* Internship availability */}
          <div
            className="mt-6 inline-flex
              items-center gap-2 rounded-full
              border border-emerald-500/20
              bg-emerald-500/10 px-4 py-2
              text-xs font-semibold
              text-emerald-700
              dark:text-emerald-400
              sm:text-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span
                className="absolute inline-flex
                  h-full w-full animate-ping
                  rounded-full bg-emerald-500
                  opacity-75"
              />

              <span
                className="relative inline-flex
                  h-2.5 w-2.5 rounded-full
                  bg-emerald-500"
              />
            </span>

            Seeking Summer 2027 Internships
          </div>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact information */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -25 }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <div className="mb-7">
              <h3
                className="text-2xl font-bold
                  text-foreground sm:text-3xl"
              >
                Get in Touch
              </h3>

              <p
                className="mt-3 text-sm
                  leading-relaxed text-muted
                  sm:text-base"
              >
                I am interested in opportunities
                in software engineering, data
                engineering, and artificial
                intelligence.
              </p>
            </div>

            {/* Contact cards */}
            {contactLinks.map((contact) => {
              const Icon = contact.icon;

              return (
                <motion.div
                  key={contact.label}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -3 }
                  }
                  className="flex items-center
                    gap-3 rounded-2xl border
                    border-border bg-card p-4
                    transition-colors
                    hover:border-primary/40
                    sm:gap-4 sm:p-5"
                >
                  <div
                    className={`flex h-12 w-12
                      shrink-0 items-center
                      justify-center rounded-xl
                      ${contact.background}
                      ${contact.color}`}
                  >
                    <Icon size={23} />
                  </div>

                  <a
                    href={contact.href}
                    target={
                      contact.label === "Email"
                        ? undefined
                        : "_blank"
                    }
                    rel={
                      contact.label === "Email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="min-w-0 flex-1"
                  >
                    <p
                      className="text-xs font-medium
                        text-muted"
                    >
                      {contact.label}
                    </p>

                    <p
                      className="mt-1 break-all
                        text-sm font-semibold
                        text-foreground
                        hover:text-primary
                        sm:text-base"
                    >
                      {contact.value}
                    </p>

                    <p
                      className="mt-1 text-xs
                        text-muted"
                    >
                      {contact.description}
                    </p>
                  </a>

                  {contact.label === "Email" ? (
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      title={
                        copied
                          ? "Email copied"
                          : "Copy email"
                      }
                      className="flex h-10 w-10
                        shrink-0 items-center
                        justify-center rounded-xl
                        border border-border
                        bg-surface text-muted
                        transition-colors
                        hover:text-primary"
                    >
                      {copied ? (
                        <Check
                          size={18}
                          className="text-emerald-500"
                        />
                      ) : (
                        <Copy size={18} />
                      )}
                    </button>
                  ) : (
                    <a
                      href={contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${contact.label}`}
                      className="flex h-10 w-10
                        shrink-0 items-center
                        justify-center rounded-xl
                        border border-border
                        bg-surface text-muted
                        transition-colors
                        hover:text-primary"
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                </motion.div>
              );
            })}

            <div aria-live="polite">
              {copied && (
                <p
                  className="text-sm font-medium
                    text-emerald-600
                    dark:text-emerald-400"
                >
                  Email address copied successfully.
                </p>
              )}

              {copyError && (
                <p className="text-sm text-muted">
                  Unable to copy automatically.
                  Please select and copy the email.
                </p>
              )}
            </div>

            {/* Location */}
            <div
              className="flex items-center gap-4
                rounded-2xl border border-border
                bg-card p-5"
            >
              <div
                className="flex h-12 w-12
                  shrink-0 items-center
                  justify-center rounded-xl
                  bg-emerald-500/10
                  text-emerald-600
                  dark:text-emerald-400"
              >
                <MapPin size={23} />
              </div>

              <div>
                <p className="text-xs text-muted">
                  Location
                </p>

                <p
                  className="mt-1 font-semibold
                    text-foreground"
                >
                  Akron, Ohio, United States
                </p>

                <p className="mt-1 text-xs text-muted">
                  Open to discussing opportunities
                </p>
              </div>
            </div>

            {/* Resume card */}
            <motion.div
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -4 }
              }
              className="rounded-3xl border
                border-primary/20
                bg-linear-to-br
                from-primary/5 via-card
                to-purple-500/5 p-6"
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex h-12 w-12
                    shrink-0 items-center
                    justify-center rounded-xl
                    bg-primary/10 text-primary"
                >
                  <FileText size={25} />
                </div>

                <div>
                  <h4
                    className="text-lg font-bold
                      text-foreground"
                  >
                    My Resume
                  </h4>

                  <p
                    className="mt-2 text-sm
                      leading-relaxed text-muted"
                  >
                    Learn more about my education,
                    professional experience,
                    projects, and technical skills.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/Manoj_Khatri_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center
                    gap-2 rounded-xl bg-blue-600
                    px-4 py-2.5 text-sm
                    font-semibold text-white
                    transition-colors
                    hover:bg-blue-700"
                >
                  <ExternalLink size={16} />
                  View Resume
                </a>

                <a
                  href="/Manoj_Khatri_Resume.pdf"
                  download
                  className="inline-flex items-center
                    gap-2 rounded-xl border
                    border-border bg-card
                    px-4 py-2.5 text-sm
                    font-semibold text-foreground
                    transition-colors
                    hover:border-primary/40"
                >
                  <Download size={16} />
                  Download
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 25 }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border
              border-border bg-card
              p-6 sm:p-8 lg:p-10"
          >
            <div
              className="mb-5 flex h-14 w-14
                items-center justify-center
                rounded-2xl bg-primary/10
                text-primary"
            >
              <Send size={26} />
            </div>

            <h3
              className="text-2xl font-bold
                text-foreground"
            >
              Send Me a Message
            </h3>

            <p
              className="mb-8 mt-3 text-sm
                leading-relaxed text-muted"
            >
              Fill out the form below to prepare
              an email and start a conversation.
            </p>

            <form
              onSubmit={handleSubmit}
              onChange={() => setDraftOpened(false)}
              className="space-y-5"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm
                    font-semibold text-foreground"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      name: event.target.value,
                    })
                  }
                  placeholder="John Smith"
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm
                    font-semibold text-foreground"
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={formData.email}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      email: event.target.value,
                    })
                  }
                  placeholder="john@example.com"
                  className={inputClass}
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm
                    font-semibold text-foreground"
                >
                  Subject
                </label>

                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      subject: event.target.value,
                    })
                  }
                  className={inputClass}
                >
                  {subjects.map((subject) => (
                    <option
                      key={subject}
                      value={subject}
                    >
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm
                    font-semibold text-foreground"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={6}
                  maxLength={1500}
                  value={formData.message}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      message: event.target.value,
                    })
                  }
                  placeholder="Tell me about your opportunity, project, or reason for reaching out..."
                  className={`${inputClass} resize-y`}
                />

                <p
                  className="mt-1 text-right
                    text-xs text-muted"
                >
                  {formData.message.length}/1500
                </p>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={
                  !formData.name.trim() ||
                  !formData.email.trim() ||
                  !formData.message.trim()
                }
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -2 }
                }
                whileTap={
                  reduceMotion
                    ? undefined
                    : { scale: 0.98 }
                }
                className="flex w-full items-center
                  justify-center gap-2
                  rounded-xl bg-blue-600
                  px-6 py-3.5 text-sm
                  font-semibold text-white
                  transition-colors
                  hover:bg-blue-700
                  disabled:cursor-not-allowed
                  disabled:opacity-50"
              >
                <Send size={18} />
                Open Email Draft
                <ArrowUpRight size={16} />
              </motion.button>

              <p
                className="text-center text-xs
                  leading-relaxed text-muted"
              >
                This opens your preferred email
                application with your message
                prefilled. You can review and
                send it from there.
              </p>

              <div aria-live="polite">
                {draftOpened && (
                  <div
                    className="rounded-xl border
                      border-primary/20
                      bg-primary/5 p-4
                      text-sm text-muted"
                  >
                    Your email draft has been
                    requested. If your email app
                    did not open, please contact
                    me directly at{" "}
                    <a
                      href={`mailto:${EMAIL}`}
                      className="break-all
                        font-semibold text-primary"
                    >
                      {EMAIL}
                    </a>
                    .
                  </div>
                )}
              </div>
            </form>
          </motion.div>
        </div>

        {/* Availability banner */}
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
          className="mt-12 flex flex-col
            items-center gap-5 rounded-3xl
            border border-border bg-card
            p-7 text-center sm:flex-row
            sm:text-left"
        >
          <div
            className="flex h-14 w-14
              shrink-0 items-center
              justify-center rounded-2xl
              bg-emerald-500/10
              text-emerald-600
              dark:text-emerald-400"
          >
            <BriefcaseBusiness size={27} />
          </div>

          <div className="flex-1">
            <h3
              className="text-lg font-bold
                text-foreground"
            >
              Looking for Summer 2027 Talent?
            </h3>

            <p
              className="mt-2 text-sm
                leading-relaxed text-muted"
            >
              I am actively seeking internship
              opportunities in software engineering,
              data engineering, and AI/ML.
              Let&apos;s explore how I can
              contribute to your team.
            </p>
          </div>

          <a
            href="https://www.linkedin.com/in/manojkhatri10/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0
              items-center justify-center
              gap-2 rounded-xl bg-blue-600
              px-5 py-3 text-sm
              font-semibold text-white
              transition-colors
              hover:bg-blue-700"
          >
            <Linkedin size={18} />
            Let&apos;s Connect
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
