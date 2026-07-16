import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-slate-50 py-20">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-3xl border border-slate-200 bg-slate-800 px-8 py-14 text-center lg:flex-row lg:text-left">

        {/* Left */}

        <div>

          <h2 className="text-4xl font-bold text-white">
            Start Your Free Trial Today
          </h2>

          <p className="mt-4 max-w-xl text-slate-300">
            No credit card required. Experience AI-powered customer
            support for 14 days and see the difference.
          </p>

        </div>

        {/* Right */}

        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700">

          Start Free Trial

          <ArrowRight size={20} />

        </button>

      </div>

    </section>
  );
}