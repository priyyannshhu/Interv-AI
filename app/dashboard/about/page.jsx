"use client";

import Header from "@/app/dashboard/_components/Header";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-white text-gray-900">
      {/* Top Content */}
      <div className="flex-grow">
        <section className="max-w-5xl mx-auto py-16 pb-6 px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
            About Interv AI
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            We're on a mission to transform interview preparation with
            cutting-edge AI.
          </p>
        </section>

        <section className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 pb-16">
          {[
            {
              title: "Our Mission",
              desc: "To empower every candidate with accessible, personalized, and intelligent mock interviews, so they can build confidence and succeed in their careers.",
            },
            {
              title: "Our Story",
              desc: "Born from the frustration of traditional prep methods, IntervAI started as a side project to help peers — and evolved into a full-fledged AI companion.",
            },
            {
              title: "How We Work",
              desc: "We blend advanced LLMs with real-time feedback, intuitive UI, and progress tracking — all with one goal: to make you interview-ready, faster.",
            },
            {
              title: "What We Believe",
              desc: "Interview prep shouldn't be boring, expensive, or overwhelming. It should be smart, adaptive, and centered around you.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-left"
            >
              <h3 className="text-xl font-semibold text-indigo-600 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-700">{item.desc}</p>
            </div>
          ))}
        </section>
      </div>

      {/* Footer / Connect Section */}
      <section className="w-full py-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Left Side - Text */}
            <div className="text-left">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                Connect with me
              </h2>
              <p className="text-gray-600">
                Let’s collaborate, connect, or just say hi 👋
              </p>
            </div>

            {/* Right Side - Icons */}
            <div className="flex gap-6">
              <a
                href="https://github.com/priyyannshhu"
                target="_blank"
                className="text-gray-700 hover:text-black transition"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/priyanshu-vishwakarmaa/"
                target="_blank"
                className="text-gray-700 hover:text-indigo-700 transition"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:data.priyyannshhu@gmail.com"
                className="text-gray-700 hover:text-red-600 transition"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
