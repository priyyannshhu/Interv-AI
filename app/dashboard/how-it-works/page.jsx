"use client";

import Header from "@/app/dashboard/_components/Header";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function HowItWorksPage() {
  const router = useRouter();
  return (
    <main className="min-h-screen w-full bg-white text-gray-900">
      <section className="max-w-5xl mx-auto py-16 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-black-600 mb-4">
          Interv AI: Your Interview Preparation Companion
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
          Master your interviews with AI-powered practice and personalized
          insights
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 pb-16">
        {[
          {
            step: "Step 1: Sign Up or Log In",
            desc: "Create an account or log in using Clerk. Build a personalized profile that tracks your interview journey and stores preferences.",
          },
          {
            step: "Step 2: Choose Your Interview Type",
            desc: "Select from technical, behavioral, or mixed interviews. Customize difficulty, topics, and duration to match your career goals.",
          },
          {
            step: "Step 3: Start the Mock Interview",
            desc: "Our AI generates dynamic, contextually relevant questions powered by Gemini. One question at a time keeps you focused and engaged.",
          },
          {
            step: "Step 4: Submit Your Answers",
            desc: "Respond via text or multiple-choice options. Our intuitive interface tracks your responses and provides a seamless experience.",
          },
          {
            step: "Step 5: Receive Real-Time Feedback",
            desc: "Get instant, AI-powered analysis of your responses. Understand your strengths, areas for improvement, and receive detailed scoring.",
          },
          {
            step: "Step 6: Continue Practicing",
            desc: "Access your interview history, track progress, and keep refining your skills with unlimited mock interviews and adaptive challenges.",
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-left"
          >
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">
              {item.step}
            </h3>
            <p className="text-gray-700">{item.desc}</p>
          </div>
        ))}
      </section>

      <div className="text-center mb-20">
        <Button
          onClick={() => router.push("/dashboard")}
          className="text-lg px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white"
        >
          Start Your Interview Journey
        </Button>
      </div>
    </main>
  );
}
