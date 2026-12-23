"use client";

import { ExternalLink, Github, Zap, Database, MessageSquare } from "lucide-react";

const projects = [
  {
    title: "ZippyCode – A Coding Platform",
    description:
      "Web-based platform for students and instructors to share, retrieve, and manage code snippets efficiently. Optimized backend and frontend features for user-friendly navigation and scalable performance.",
    tags: ["Java", "Spring Boot", "React", "Javascript", "Clerk", "fetch API", "daisyUI", "Tailwind CSS"],
    features: [
      {
        icon: <Zap className="w-4 h-4" />,
        text: "Full-stack development with React.js, Node.js, TypeScript",
      },
      {
        icon: <Database className="w-4 h-4" />,
        text: "Optimized backend for fast code retrieval and storage",
      },
      {
        icon: <MessageSquare className="w-4 h-4" />,
        text: "User-friendly interface for sharing and managing code",
      },
    ],
    github: "",
    demo: null,
    period: "Jan 2026 - Present",
  },
];

const moreProjects = [
  {
    title: "BookFinder Web Application",
    description: "Integrated Google Books API to provide book search functionality with title, author, cover images, and ratings.",
    tags: ["Next.js", "React.js", "TypeScript", "REST API"],
  },
  {
    title: "Endless Runner Game",
    description: "Developed Temple Run–style endless runner with obstacle spawning, collision detection, scoring, and increasing difficulty over time.",
    tags: ["Unity", "C#",],
  },
  {
    title: "AirDraw: Webcam-Based Virtual Drawing System",
    description: "Built a real-time gesture-based drawing system using Python, OpenCV, MediaPipe Hands, and NumPy.",
    tags: ["Python", "OpenCV", "Numpy"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-medium text-blue-500 mb-2 uppercase tracking-wider">
            Projects
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Work</span>
          </h3>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Showcasing projects that demonstrate scalable architecture and performance optimization
          </p>
        </div>

        {/* Featured Project */}
        {projects.map((project, index) => (
          <div
            key={index}
            className="mb-16 bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-white/5 rounded-3xl overflow-hidden"
          >
            <div className="grid lg:grid-cols-2 gap-8 p-8">
              {/* Project Info */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-blue-600/10 text-blue-400 text-xs font-medium rounded-full">
                    Featured Project
                  </span>
                  <span className="text-xs text-gray-500">{project.period}</span>
                </div>
                <h4 className="text-3xl font-bold text-white mb-4">
                  {project.title}
                </h4>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  {project.features.map((feature, fIndex) => (
                    <div
                      key={fIndex}
                      className="flex items-center gap-3 text-sm text-gray-400"
                    >
                      <div className="p-2 bg-white/5 rounded-lg text-blue-400">
                        {feature.icon}
                      </div>
                      {feature.text}
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1.5 bg-white/5 text-gray-300 text-sm rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl transition-colors"
                    >
                      <Github className="w-5 h-5" />
                      View Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>

              {/* Project Visual */}
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-2xl p-8 h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center">
                      <Zap className="w-12 h-12 text-white" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="p-4 bg-black/30 rounded-xl">
                        <div className="text-2xl font-bold text-white">100+</div>
                        <div className="text-xs text-gray-400">Users (target)</div>
                      </div>
                      <div className="p-4 bg-black/30 rounded-xl">
                        <div className="text-2xl font-bold text-white">1000+</div>
                        <div className="text-xs text-gray-400">Snippets (in progress)</div>
                      </div>
                      <div className="p-4 bg-black/30 rounded-xl">
                        <div className="text-2xl font-bold text-white">&lt;200ms</div>
                        <div className="text-xs text-gray-400">Avg Load Time (goal) </div>
                      </div>
                      <div className="p-4 bg-black/30 rounded-xl">
                        <div className="text-2xl font-bold text-white">100%+</div>
                        <div className="text-xs text-gray-400">Responsive UI (planned)</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Other Projects */}
        <h4 className="text-2xl font-bold text-white mb-8 text-center">
          Other Projects
        </h4>
        <div className="grid md:grid-cols-3 gap-6">
          {moreProjects.map((project, index) => (
            <div
              key={index}
              className="p-6 bg-[#111] border border-white/5 rounded-2xl hover:border-blue-500/20 transition-all group"
            >
              <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center mb-4 text-blue-500 group-hover:scale-110 transition-transform">
                <Database className="w-6 h-6" />
              </div>
              <h5 className="text-lg font-semibold text-white mb-2">
                {project.title}
              </h5>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-2 py-1 bg-white/5 text-gray-400 text-xs rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}