import { AudioLines, Mail, ShieldCheck } from "lucide-react";

const footerColumns = [
  {
    title: "Industry",
    links: ["Banking", "Finance", "Insurance", "Fintech"],
  },
  {
    title: "Tools",
    links: ["Web Crawler", "Resume Screener", "Document Processor"],
  },
  {
    title: "Company",
    links: ["About Us", "Blog", "Careers"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service"],
  },
];

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.558V9h3.556v11.452z" />
    </svg>
  );
}

function XIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.943 10.62 20.283 3h-1.503l-5.505 6.62L8.86 3H3.5l6.65 9.55L3.5 21h1.503l5.815-6.99L15.14 21h5.36l-6.557-10.38zm-2.06 2.475-.674-.964L5.36 4.15h2.31l4.31 6.166.674.964 5.6 8.01h-2.31l-4.57-6.53z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">

          {/* Left */}
          <div>

            <a href="#" className="flex items-center gap-2">
              <AudioLines size={26} className="text-slate-900" />
              <span className="text-2xl font-bold text-slate-900">
                support.ai
              </span>
            </a>

            <p className="mt-5 max-w-sm leading-7 text-slate-500">
              AI-powered support that streamlines operations, delights
              customers, and drives growth for your business.
            </p>

            <div className="mt-8 flex flex-col gap-5">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100">
                  <Mail size={18} className="text-slate-700" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Get in touch</p>
                  <p className="font-semibold text-slate-900">hello@support.ai</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100">
                  <LinkedinIcon width={18} height={18} className="text-slate-700" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Connect with us</p>
                  <p className="font-semibold text-slate-900">LinkedIn</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100">
                  <XIcon width={16} height={16} className="text-slate-700" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Connect with us</p>
                  <p className="font-semibold text-slate-900">X</p>
                </div>
              </div>

            </div>

          </div>

          {/* Right */}
          <div className="grid gap-10 border-t border-slate-200 pt-10 sm:grid-cols-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12 xl:grid-cols-4">

            {footerColumns.map((column) => (
              <div key={column.title}>

                <h3 className="border-l-2 border-slate-600 pl-3 font-bold text-slate-900">
                  {column.title}
                </h3>

                <ul className="mt-5 flex flex-col gap-4">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-slate-500 transition hover:text-slate-900"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>

              </div>
            ))}

          </div>

        </div>

        {/* Certifications */}
        <div className="mt-14 border-t border-slate-200 pt-10 lg:ml-[calc(33.333%+3rem)]">

          <h3 className="border-l-2 border-slate-600 pl-3 font-bold text-slate-900">
            Certifications
          </h3>

          <div className="mt-5 flex items-center gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-slate-300">
              <ShieldCheck size={26} className="text-slate-700" />
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-200">
              <span className="text-[10px] font-bold tracking-wide text-slate-400">
                ISO
              </span>
            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}