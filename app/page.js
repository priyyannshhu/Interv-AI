"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Header from "@/app/dashboard/_components/Header";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col">

  <div className="relative z-10">
      <Header />

      {/* New Release Tag */}
      <div className="bg-indigo-100 text-indigo-700 text-sm font-medium px-4 py-1 rounded-md w-fit mx-auto mt-6">
        🚀 New Release – <Link href="/dashboard/upgrade" className="underline">See what's new →</Link>
      </div>

      {/* Hero Section */}
      <section className="text-center space-y-6 mt-10 px-6">
        <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight tracking-tight">
          Your Personal <span className="text-indigo-600">AI Interview Coach</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Double your chances of landing that job offer with our AI-powered mock interviews and instant feedback.
        </p>
        <div className="flex justify-center gap-4 mt-6 flex-wrap">
          <Link href="/dashboard">
            <Button className="px-6 py-3 text-lg">Get Started</Button>
          </Link>
          <Link href="dashboard/how-it-works">
            <Button variant="outline" className="px-6 py-3 text-lg">Learn More</Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 ">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            { title: "Realistic Mock Interviews", desc: "Simulate real job interviews with tailored questions." },
            { title: "AI Text Feedback Only", desc: "Get personalized feedback on your responses." },
            { title: "Track Your Progress", desc: "Get improvement reports after every session." },
          ].map((f, i) => (
            <div key={i} className=" rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold">How It Works</h2>
          <p className="text-lg text-gray-600">
            Start in 3 simple steps and boost your confidence for any technical or HR interview.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
            {[
              { step: "1", title: "Enable Mic & Cam", desc: "We don’t record anything. You control your access." },
              { step: "2", title: "Answer 5 Questions", desc: "Speak freely while AI listens and analyzes you." },
              { step: "3", title: "Get AI Report", desc: "Receive detailed feedback on your communication and response." },
            ].map((s, i) => (
              <div key={i} className="bg-indigo-50/50 rounded-xl p-6">
                <div className="text-4xl font-bold text-indigo-600">{s.step}</div>
                <h3 className="text-xl font-semibold mt-2">{s.title}</h3>
                <p className="text-gray-700 mt-1">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-6 bg-indigo-600 text-white text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Boost Your Confidence?</h2>
        <p className="text-lg mb-6">Join hundreds of job seekers prepping smart with Interv-AI by Priyanshu.</p>
        <Link href="/dashboard">
          <Button className="bg-white text-indigo-600 text-lg px-6 py-3 font-medium hover:bg-indigo-100">
            Start Mock Interview
          </Button>
        </Link>
      </section>
        </div>

    </main>
  );
}