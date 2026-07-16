"use client";

import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { name: "Features", href: "#features" },
  { name: "Solutions", href: "#solutions" },
  { name: "Pricing", href: "#pricing" },
  { name: "Resources", href: "#resources" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 sm:gap-3">
          <span className="text-base font-bold text-slate-900 sm:text-xl">
            SupportAI
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-800 xl:text-base"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-4">
          <button className="rounded-lg border border-blue-300 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50 xl:px-5 xl:py-2.5 xl:text-base">
            Login
          </button>

          <button className="flex items-center gap-2 rounded-lg bg-slate-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 xl:px-6 xl:py-2.5 xl:text-base">
            Start Free Trial
            <ArrowRight size={16} className="xl:hidden" />
            <ArrowRight size={18} className="hidden xl:inline" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 transition hover:bg-slate-100 lg:hidden"
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <>
              <X size={24} className="sm:hidden" />
              <X size={28} className="hidden sm:block" />
            </>
          ) : (
            <>
              <Menu size={24} className="sm:hidden" />
              <Menu size={28} className="hidden sm:block" />
            </>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          isOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="border-t border-slate-200 bg-white px-4 py-5 sm:px-6 sm:py-6">
          <nav className="flex flex-col gap-4 sm:gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-medium text-slate-700 transition hover:text-slate-900"
              >
                {link.name}
              </a>
            ))}

            <div className="mt-3 flex flex-col gap-3 sm:mt-4">
              <button className="rounded-lg border border-blue-300 py-3 font-medium text-blue-600 transition hover:bg-blue-50">
                Login
              </button>

              <button className="flex items-center justify-center gap-2 rounded-lg bg-slate-600 py-3 font-semibold text-white transition hover:bg-slate-700">
                Start Free Trial
                <ArrowRight size={18} />
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}