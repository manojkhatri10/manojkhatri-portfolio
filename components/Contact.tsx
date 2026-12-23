"use client";

import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create mailto link
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:khatri.manoj107@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 bg-[#080808]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-medium text-blue-500 mb-2 uppercase tracking-wider">
            Get In Touch
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-4">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h3>
          <p className="text-gray-500 max-w-2xl mx-auto">
            I&apos;m always open to discussing new opportunities, interesting projects, or just having a chat about technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h4 className="text-2xl font-semibold text-white mb-8">
              Contact Information
            </h4>

            <div className="space-y-6 mb-10">
              <a
                href="mailto:khatri.manoj107@gmail.com"
                className="flex items-center gap-4 p-4 bg-[#111] border border-white/5 rounded-xl hover:border-blue-500/30 transition-all group"
              >
                <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600/20 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-white font-medium">khatri.manoj107@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:(+1)234-706-0314"
                className="flex items-center gap-4 p-4 bg-[#111] border border-white/5 rounded-xl hover:border-blue-500/30 transition-all group"
              >
                <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600/20 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="text-white font-medium">(+1)234-706-0314</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-[#111] border border-white/5 rounded-xl">
                <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-500">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="text-white font-medium">Akron, Ohio</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <h5 className="text-lg font-medium text-white mb-4">Follow Me</h5>
            <div className="flex gap-4">
              <a
                href="https://github.com/manojkhatri10"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-[#111] border border-white/5 rounded-xl hover:border-blue-500/30 hover:bg-white/5 transition-all group"
              >
                <Github className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a
                href="https://www.linkedin.com/in/manojkhatri10/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-[#111] border border-white/5 rounded-xl hover:border-blue-500/30 hover:bg-white/5 transition-all group"
              >
                <Linkedin className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[#111] border border-white/10 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-600 transition-all"
                  placeholder="Lionel Messi"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[#111] border border-white/10 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-600 transition-all"
                  placeholder="messi10@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-[#111] border border-white/10 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-600 transition-all resize-none"
                  placeholder="Share me about your project or informations..."
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium transition-all hover:scale-[1.02]"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}