import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Learning Journey', href: '#learning-journey' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F3E9DC]/92 backdrop-blur-md border-b border-[#301912]/12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-element Brand Lockup */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-[#301912] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#301912] rounded-sm"
        >
          <span
            aria-hidden="true"
            className="w-11 h-11 overflow-hidden flex items-center justify-center shrink-0"
          >
            <img
              src="/assets/aistudio/Gemini_Generated_Image_e54jx7e54jx7e54j_713d0fd0.png"
              alt=""
              className="w-full h-full object-cover object-[50%_38%] scale-[1.85] mix-blend-multiply"
            />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">
            Khadeejah Fahm
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-[#4A2C21]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#301912] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#805A43] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#301912] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#projects"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide bg-[#301912] text-[#F3E9DC] rounded-lg hover:bg-[#4A2C21] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#301912]"
          >
            Explore My Work
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#301912]/20 text-[#301912] hover:bg-[#301912]/5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#301912]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#301912]/10 bg-[#FAF5EE] px-5 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 text-sm font-medium text-[#301912] rounded-md hover:bg-[#301912]/5 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#projects"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full py-2.5 px-4 text-sm font-semibold bg-[#301912] text-[#F3E9DC] rounded-lg hover:bg-[#4A2C21] transition-colors"
            >
              Explore My Work
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
