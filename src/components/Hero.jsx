import { Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-stone-50">
      <style>{`
        @keyframes scrollUp {
          0%   { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes typeLoop {
          0%   { width: 0; }
          45%  { width: 100%; }
          70%  { width: 100%; }
          100% { width: 0; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .chat-track {
          animation: scrollUp 14s linear infinite;
        }
        .typing-text {
          display: inline-block;
          overflow: hidden;
          white-space: nowrap;
          vertical-align: bottom;
          animation: typeLoop 5s ease-in-out infinite;
        }
        .typing-cursor {
          animation: blink 0.9s step-end infinite;
        }
      `}</style>

      <div className="mx-auto grid max-w-7xl items-center justify-items-center gap-16 px-6 py-20 lg:h-[80vh] lg:grid-cols-2 lg:justify-items-stretch lg:gap-12 lg:py-0">

        {/* Left */}

        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

          <span className="rounded-full bg-slate-200 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600 sm:px-4 sm:py-2">
            AI Customer Support
          </span>

          <h1 className="mt-6 text-3xl font-extrabold leading-tight text-slate-800 sm:text-4xl lg:text-5xl">
            Customer Support that never sleeps 
            
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-500 sm:max-w-2xl sm:text-lg sm:leading-8 lg:max-w-lg">
            AI-powered support that delivers instant answers,
            happier customers, and a more efficient team.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 sm:mt-10 lg:justify-start">

            <button className="rounded-xl bg-slate-600 px-6 py-3.5 font-semibold text-white transition hover:bg-slate-700 sm:px-7 sm:py-4">
              Start Free Trial
            </button>

            <button className="rounded-xl border border-slate-300 px-6 py-3.5 font-semibold text-slate-600 hover:bg-slate-100 sm:px-7 sm:py-4">
              Request Demo
            </button>

          </div>

          <div className="mt-8 flex items-center gap-6 sm:mt-10">

            <div className="flex items-center gap-1">

              <Star className="fill-slate-500 text-slate-500" />

              <span className="font-semibold text-slate-700">
                4.8/5
              </span>

            </div>

            <p className="text-sm text-slate-500">
              from 2,000+ reviews
            </p>

          </div>

        </div>

        {/* Right */}

        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">

          <div className="relative h-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-white lg:h-[360px]">

            {/* fade masks */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-8 bg-gradient-to-b from-white to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-14 z-10 h-8 bg-gradient-to-t from-white to-transparent" />

            {/* scrolling message list */}
            <div className="absolute inset-x-0 top-0 bottom-14 overflow-hidden px-4 pt-5">
              <div className="chat-track flex flex-col gap-2.5">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex flex-col gap-2.5">

                    <div className="max-w-[75%] self-start rounded-2xl rounded-bl-sm bg-stone-100 px-3.5 py-2 text-xs text-slate-600">
                      Hi! Do you offer 24/7 support?
                    </div>

                    <div className="max-w-[75%] self-end rounded-2xl rounded-br-sm bg-slate-600 px-3.5 py-2 text-xs text-white">
                      Yes, our AI agent is on around the clock.
                    </div>

                    <div className="max-w-[75%] self-start rounded-2xl rounded-bl-sm bg-stone-100 px-3.5 py-2 text-xs text-slate-600">
                      Can it handle refund requests too?
                    </div>

                    <div className="max-w-[75%] self-end rounded-2xl rounded-br-sm bg-slate-600 px-3.5 py-2 text-xs text-white">
                      It can, and it escalates edge cases to your team.
                    </div>

                    <div className="max-w-[75%] self-start rounded-2xl rounded-bl-sm bg-stone-100 px-3.5 py-2 text-xs text-slate-600">
                      That's exactly what we need.
                    </div>

                    <div className="max-w-[75%] self-end rounded-2xl rounded-br-sm bg-slate-600 px-3.5 py-2 text-xs text-white">
                      Glad it helps! Want a live walkthrough?
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* typing indicator bar */}
            <div className="absolute inset-x-0 bottom-0 flex h-14 items-center border-t border-slate-200 bg-white px-4">
              <span className="whitespace-nowrap font-mono text-xs text-slate-500">
                <span className="typing-text">Typing a reply</span>
                <span className="typing-cursor">|</span>
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}