"use client"
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const comparisons = [
  {
    problem: {
      title: "Long response times",
      description:
        "Customers often wait minutes or even hours before receiving assistance.",
    },
    solution: {
      title: "Instant responses",
      description:
        "Responds to customers in seconds, 24/7, with no waiting.",
    },
  },
  {
    problem: {
      title: "Limited business hours",
      description:
        "Support is only available when agents are online or during office hours.",
    },
    solution: {
      title: "Always available",
      description:
        "Provides uninterrupted support around the clock, every day of the year.",
    },
  },
  {
    problem: {
      title: "Inconsistent responses",
      description:
        "Different agents may provide different answers to the same question.",
    },
    solution: {
      title: "Built-in consistency",
      description:
        "Every customer receives accurate, standardized, and reliable responses.",
    },
  },
  {
    problem: {
      title: "Agent burnout & backlog",
      description:
        "Repetitive tickets overwhelm support teams and slow response times.",
    },
    solution: {
      title: "Instant, tireless support",
      description:
        "Handles unlimited conversations without fatigue or delays.",
    },
  },
  {
    problem: {
      title: "High support costs",
      description:
        "Growing support teams means higher hiring, training, and operational costs.",
    },
    solution: {
      title: "Lower operating costs",
      description:
        "Automates routine conversations to reduce support expenses.",
    },
  },
  {
    problem: {
      title: "Limited scalability",
      description:
        "Handling more customers requires hiring more support agents.",
    },
    solution: {
      title: "Unlimited scalability",
      description:
        "Supports thousands of customers simultaneously without extra staff.",
    },
  },
];

export default function Comparison() {
  const [index, setIndex] = useState(0);

  const total = comparisons.length;
  const row = comparisons[index];

  const goNext = () => {
    setIndex((prev) => (prev + 1) % total);
  };

  const goPrev = () => {
    setIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  // Auto play (mobile carousel only)
  useEffect(() => {
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, []);

  // Keyboard support (mobile carousel only)
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <>
      {/* ---------- Desktop / laptop layout (table) ---------- */}
      <section className="hidden bg-white py-24 md:block">
        <div className="mx-auto max-w-7xl px-6">

          <h2 className="text-center text-4xl font-bold text-slate-900">
            Human Support vs{" "}
            <span className="text-blue-600">SupportAI</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-center leading-8 text-slate-500">
            See the difference automation makes across every stage of support.
          </p>

          <div className="mt-14 grid grid-cols-2 gap-4 rounded-3xl bg-slate-100 p-4">

            {/* Left column: Human Support */}
            <div>
              <div className="px-4 py-6 sm:px-8">
                <p className="text-center text-2xl font-bold text-slate-900">
                  Human Support
                </p>
              </div>

              {comparisons.map((r, i) => (
                <div
                  key={i}
                  className={`flex gap-4 px-4 py-7 sm:px-8 ${
                    i !== 0 ? "border-t border-slate-200/70" : ""
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100">
                    <AlertTriangle size={19} className="text-red-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">
                      {r.problem.title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {r.problem.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right column: floating white card */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="px-4 py-6 sm:px-8">
                <p className="text-center text-2xl font-bold text-slate-900">
                  Using <span className="text-blue-600">SupportAI</span>
                </p>
              </div>

              {comparisons.map((r, i) => (
                <div
                  key={i}
                  className={`flex gap-4 px-4 py-7 sm:px-8 ${
                    i !== 0 ? "border-t border-slate-100" : ""
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
                    <CheckCheck size={19} className="text-emerald-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">
                      {r.solution.title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {r.solution.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* ---------- Mobile layout (carousel) ---------- */}
      <section className="flex min-h-screen w-full items-center justify-center bg-[#f8f9fa] px-6 py-16 md:hidden">
        <div className="w-full max-w-sm">

          {/* Navigation */}
          <div className="mb-8 flex items-center justify-between">

            <button
              onClick={goPrev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              {comparisons.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-8 bg-blue-600"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <ChevronRight size={18} />
            </button>

          </div>

          {/* Animated Content */}
          <div
            key={index}
            className="animate-in fade-in slide-in-from-right-4 duration-700 ease-out"
          >

            {/* Human Support */}
            <div className="mb-5 min-h-[190px] rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:bg-slate-50">

              <p className="mb-6 text-center text-lg font-bold text-slate-900">
                Human Support
              </p>

              <div className="flex items-start gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 transition-transform duration-300 hover:scale-110">
                  <AlertTriangle size={20} className="text-red-600" />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    {row.problem.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {row.problem.description}
                  </p>
                </div>

              </div>

            </div>

            {/* AI Support */}
            <div className="min-h-[190px] rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:bg-slate-50">

              <p className="mb-6 text-center text-lg font-bold text-slate-900">
                Using <span className="text-blue-600">SupportAI</span>
              </p>

              <div className="flex items-start gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 transition-transform duration-300 hover:scale-110">
                  <Check size={20} className="text-blue-600" />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    {row.solution.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {row.solution.description}
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Progress */}
          <div className="mt-8">

            <div className="h-1 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-500"
                style={{
                  width: `${((index + 1) / total) * 100}%`,
                }}
              />
            </div>

            <p className="mt-3 text-center text-sm text-slate-400">
              {index + 1} of {total}
            </p>

          </div>

        </div>
      </section>
    </>
  );
}