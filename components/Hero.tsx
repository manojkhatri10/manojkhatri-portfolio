"use client";

import { Github, Linkedin, Mail, MapPin, Phone, ArrowDown, Download } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 py-32">
        <div className="text-center space-y-8">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-sm font-medium text-emerald-400">Open to new opportunities</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="text-white">Hi, I&apos;m </span>
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Manoj Khatri
              </span>
            </h1>
            
            <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-400">
            Entrepreneurial Programs Intern @ <span className="text-blue-400">UARF</span>
            </h2>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Aspiring Software Engineer focused on building <span className="text-white font-medium">scalable web</span> and{" "}
            <span className="text-white font-medium">backend application</span> using{" "}
            <span className="text-blue-400 font-semibold">modern technologies</span>
          </p>

          {/* Stats Grid */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-10 pt-4">
            <div className="text-center px-4">
              <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                8+
              </div>
              <div className="text-xs sm:text-sm text-gray-500 mt-1 font-medium uppercase tracking-wider">
                Projects Delivered
              </div>
            </div>
            <div className="text-center px-4 border-l border-r border-white/10">
              <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                10+
              </div>
              <div className="text-xs sm:text-sm text-gray-500 mt-1 font-medium uppercase tracking-wider">
                Features / APIs Built
              </div>
            </div>
            <div className="text-center px-4">
              <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                1000+
              </div>
              <div className="text-xs sm:text-sm text-gray-500 mt-1 font-medium uppercase tracking-wider">
                Lines of Production-Quality Code
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center justify-center gap-2 text-gray-500">
            <MapPin size={18} className="text-gray-600" />
            <span className="text-sm font-medium">Akron, Ohio, USA</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="#contact"
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-2xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] hover:-translate-y-0.5"
            >
              <Mail size={20} />
              <span>Get in Touch</span>
            </a>
            <a
              href="/Manoj_Khatri_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Download size={20} />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-3 pt-6">
            {[
              { icon: Github, href: "https://github.com/manojkhatri10", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/manojkhatri10/", label: "LinkedIn" },
              { icon: Mail, href: "mailto:khatri.manoj107@gmail.com", label: "Email" },
              { icon: Phone, href: "tel:(+1)2347060314", label: "Phone" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
                aria-label={social.label}
              >
                <social.icon size={22} className="text-gray-400 group-hover:text-white transition-colors" />
              </a>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
          <a 
            href="#about" 
            className="flex flex-col items-center gap-2 text-gray-500 hover:text-white transition-colors group"
          >
            <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
            <ArrowDown size={20} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}