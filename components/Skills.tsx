"use client";

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "Java", level: 95 },
      { name: "C/C++", level: 80 },
      { name: "JavaScript", level: 75 },
      { name: "Spring Boot", level: 95 },
      { name: "Node.js", level: 70 },
      { name: "REST APIs", level: 95 },
      { name: "Docker", level: 85 },
      { name: "AWS", level: 75 },
    ],
  },
];

const techStack = [
  { name: "Java", category: "Languages" },
  { name: "Spring Boot", category: "Frameworks" },
  { name: "Docker", category: "DevOps" },
  { name: "GitHub Actions", category: "CI/CD" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#080808]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-medium text-blue-500 mb-2 uppercase tracking-wider">
            Skills & Expertise
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-4">
          Tech Stack &  <span className="gradient-text">Skill</span>
          </h3>
          <p className="text-gray-500 max-w-2xl mx-auto">
          Tech stack and skills for building scalable, high-performance software solutions.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="w-full mb-16">
  {skillCategories.map((category, catIndex) => (
    <div
      key={catIndex}
      className="p-6 bg-[#111] border border-white/5 rounded-2xl w-full"
    >
      <h4 className="text-lg font-semibold text-white mb-6">{category.title}</h4>

      <div className="space-y-5">
        {category.skills.map((skill, skillIndex) => (
          <div key={skillIndex}>
            <div className="flex justify-between items-center mb-2 w-full">
              <span className="text-gray-300 font-medium">{skill.name}</span>
              <span className="text-sm text-gray-500">{skill.level}%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden w-full">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-1000"
                style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Cloud */}
        <div className="text-center">
          <h4 className="text-xl font-semibold text-white mb-8">
            Full Tech Stack
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="group relative px-4 py-2 bg-[#111] border border-white/5 rounded-xl hover:border-blue-500/30 transition-all cursor-default"
              >
                <span className="text-gray-300 group-hover:text-white transition-colors">
                  {tech.name}
                </span>
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-blue-600 text-xs text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {tech.category}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Core Competencies */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-gradient-to-br from-blue-600/10 to-transparent border border-blue-500/20 rounded-2xl text-center">
            <div className="text-4xl font-bold gradient-text mb-2">DSA</div>
            <p className="text-gray-400 text-sm">Data Structures & Algorithms</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-purple-600/10 to-transparent border border-purple-500/20 rounded-2xl text-center">
            <div className="text-4xl font-bold gradient-text mb-2">Cloud & DevOps</div>
            <p className="text-gray-400 text-sm">Docker, AWS, CI/CD</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-pink-600/10 to-transparent border border-pink-500/20 rounded-2xl text-center">
            <div className="text-4xl font-bold gradient-text mb-2">Performance</div>
            <p className="text-gray-400 text-sm">Optimized Latency & Throughput</p>
          </div>
        </div>
      </div>
    </section>
  );
}