"use client";

import { Code2, Database, Cloud, Zap, GraduationCap} from "lucide-react";

const highlights = [
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "Software Development",
    description: "Building applications with TypeScript, Java, and React.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "Databases & Data",
    description: "SQL, NoSQL, and data modeling.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: <Cloud className="w-6 h-6" />,
    title: "Backend Fundamentals",
    description: "REST APIs, server-side logic, and data flow.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Problem Solving",
    description: "Strong foundation in algorithms and debugging.",
    gradient: "from-orange-500 to-amber-500",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0d0d0d] to-[#0a0a0a]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block px-4 py-2 bg-blue-500/10 text-blue-400 text-sm font-semibold rounded-full mb-4">
            ABOUT ME
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Aspiring{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Software Engineer
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Passionate about building Practical & User-Focused Software
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="prose prose-lg">
              <p className="text-gray-300 text-lg leading-relaxed">
                I&apos;m a <span className="text-white font-semibold">Computer Science & Applied Mathematics</span> student at{" "}
                <span className="text-blue-400 font-semibold">the University of Akron</span>, with hands-on experience building web applications using modern technologies such as TypeScript, React, and Next.js. I enjoy turning ideas into functional, user-friendly software.
              </p>
              
              <p className="text-gray-400 leading-relaxed mt-6">
                My academic and personal projects have strengthened my understanding of{" "}
                <span className="text-white">data structures, problem-solving, APIs, and component-based design.</span> I focus on writing clean, maintainable code and continuously improving my technical skills.
              </p>
              
              <p className="text-gray-400 leading-relaxed mt-6">
                I&apos;m actively seeking opportunities to apply my knowledge in a professional environment, learn from experienced engineers, and contribute to impactful software projects.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="text-2xl font-bold text-white">2+</div>
                <div className="text-xs text-gray-500 mt-1">Years Learning & Coding</div>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="text-2xl font-bold text-white">8+</div>
                <div className="text-xs text-gray-500 mt-1">Academic & Personal Projects</div>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="text-2xl font-bold text-white">10+</div>
                <div className="text-xs text-gray-500 mt-1">Technologies & Tools used</div>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="group p-6 bg-[#111]/80 backdrop-blur-sm border border-white/5 rounded-2xl hover:border-white/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center mb-5 text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h4 className="font-semibold text-white text-lg mb-2">{item.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Education Card */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10 border border-white/10 rounded-3xl p-8 sm:p-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
          
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-start gap-5">
              <div className="p-4 bg-white/10 rounded-2xl">
                <GraduationCap className="w-8 h-8 text-blue-400" />
              </div>
              <div>
                <h4 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  The University of Akron
                </h4>
                <p className="text-gray-400 text-lg">
                  B.Tech in Computer Science and Applied Mathematics
                </p>
              </div>
            </div>
            
            <div className="md:text-right">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-1">
                3.489
              </div>
              <div className="text-sm text-gray-400 font-medium">CGPA</div>
              <div className="text-sm text-gray-500 mt-2">Aug 2022 - May 2026</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}