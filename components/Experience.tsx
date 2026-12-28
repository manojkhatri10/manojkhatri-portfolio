"use client";

import { Building2, Calendar, ArrowUpRight, Sparkles } from "lucide-react";

const experiences = [
  {
    company: "University of Akron Research Foundation",
    team: "Support university-wide entrepreneurial initiatives including Starting Line, I-Corps, I-Pitch, and Spark Fund, helping early-stage founders turn ideas into scalable ventures.",
    role: "Entrepreneurial Programs Intern",
    period: "April 2025 - December 2026",
    location: "Akron",
    current: true,
    color: "blue",
    achievements: [
      {
        title: "Startup Program Operations",
        description: "Coordinated execution of entrepreneurship initiatives (Starting Line, I-Corps, I-Pitch, Spark Fund), supporting 30+ startups per cohort through structured programming and mentorship workflows.",
        impact: "30+ startups supported",
        tags: ["Basecamp", "Program Coordination",],
      },
      {
        title: "Participant Data Management",
        description: "Maintained detailed records and engagement tracking for 80+ participants per semester, ensuring accurate reporting and program performance analysis using Excel and SharePoint.",
        impact: "80+ participants tracked",
        tags: ["Excel", "Sharepoint"],
      },
      {
        title: "Interview Review & Evaluation",
        description: "Reviewed and organized 550+ startup interviews per cohort, contributing to venture screening, cohort selection, and program optimization.",
        impact: "550+ interviews reviewed",
        tags: ["Interview Analysis", "Documentation"],
      },
    ],
  },
  {
    company: "The University of Akron",
    team: "Goodyear Driving Oppotunity Schlorship",
    role: "Peer Mentor",
    period: "August 2025 - December 2026",
    location: "Akron",
    current: true,
    color: "purple",
    achievements: [
      {
        title: "Personalized Academic Mentorship",
        description: "Conducted 10–15 hrs/week one-on-one mentoring sessions with Goodyear Scholars, developing personalized academic success plans focused on goal setting, time management, and study strategies.",
        impact: "Individualized student support",
        tags: ["Mentorship", "Goal Setting", "Academic Coaching"],
      },
      {
        title: "Progress Tracking & Performance Evaluation",
        description: "Monitored short-term and long-term academic goals, documented session reports and submitted end-of-semester progress evaluations to ensure scholar accountability and measurable growth.",
        impact: "Structured performance tracking",
        tags: ["Progress Monitoring", "Reporting", "Student Development"],
      },
      {
        title: "Workshop & Program Support",
        description: "Assisted in organizing and facilitating academic workshops and development programs, collaborating with the Office of Academic and Retention Support to enhance scholar engagement.",
        impact: "Enhanced student engagement",
        tags: ["Workshop Facilitation", "Collaboration", "Communication"],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-[#080808]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block px-4 py-2 bg-purple-500/10 text-purple-400 text-sm font-semibold rounded-full mb-4">
            EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Where I&apos;ve{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
              Made Impact
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Building skills in program operations, startup support, and mentorship through hands-on internship and campus leadership experiences
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-12">
          {experiences.map((exp, expIndex) => (
            <div 
              key={expIndex} 
              className="relative"
            >
              {/* Company Card */}
              <div className={`relative overflow-hidden bg-gradient-to-br from-[#111] to-[#0d0d0d] border border-white/5 rounded-3xl p-6 sm:p-8 lg:p-10`}>
                {/* Decorative gradient */}
                <div className={`absolute top-0 right-0 w-96 h-96 bg-${exp.color}-500/5 rounded-full blur-3xl`} />
                
                {/* Header */}
                <div className="relative flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8 pb-8 border-b border-white/5">
                  <div className="flex items-start gap-5">
                    <div className={`hidden sm:flex w-16 h-16 bg-gradient-to-br from-${exp.color}-500 to-${exp.color}-600 rounded-2xl items-center justify-center shrink-0 shadow-lg shadow-${exp.color}-500/20`}>
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-2xl sm:text-3xl font-bold text-white">{exp.company}</h3>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-semibold rounded-full border border-emerald-500/20">
                            <Sparkles className="w-3 h-3" />
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-xl text-white font-medium mb-1">{exp.role}</p>
                      <p className="text-gray-500">{exp.team}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-400 text-sm bg-white/5 px-4 py-2 rounded-full w-fit">
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium">{exp.period}</span>
                  </div>
                </div>

                {/* Achievements Grid */}
                <div className="relative grid sm:grid-cols-2 gap-4 sm:gap-6">
                  {exp.achievements.map((achievement, achIndex) => (
                    <div
                      key={achIndex}
                      className="group p-5 sm:p-6 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-white/10 rounded-2xl transition-all duration-300"
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h4 className="font-semibold text-white text-lg leading-tight">
                          {achievement.title}
                        </h4>
                        <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-blue-400 transition-colors shrink-0" />
                      </div>
                      
                      <p className="text-gray-400 text-sm leading-relaxed mb-4">
                        {achievement.description}
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        {achievement.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-2.5 py-1 bg-blue-500/10 text-blue-400 text-xs font-medium rounded-lg"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="pt-3 border-t border-white/5">
                        <span className="text-emerald-400 text-sm font-semibold">
                          ↗ {achievement.impact}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}