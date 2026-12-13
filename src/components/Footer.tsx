import React from 'react';
import { Download, Github, Linkedin, Mail, RotateCcw } from 'lucide-react';
import type { ProfileSettings } from '../types/portfolio';

interface FooterProps {
  profile: ProfileSettings;
  onExportJson: () => void;
  onResetDefaults: () => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Learning Journey', href: '#learning-journey' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC<FooterProps> = ({
  profile,
  onExportJson,
  onResetDefaults,
}) => {
  return (
    <footer className="bg-[#24120D] text-[#F3E9DC] border-t border-[#F3E9DC]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-[#F3E9DC]/12">
          {/* Brand */}
          <div className="md:col-span-5 flex items-center gap-4">
            <div className="w-20 h-20 rounded-xl bg-[#FAF5EE] p-1.5 overflow-hidden shrink-0 border border-[#F3E9DC]/20 flex items-center justify-center">
              <img
                src="/assets/aistudio/Gemini_Generated_Image_e54jx7e54jx7e54j_713d0fd0.png"
                alt="Khadeejah Fahm logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="font-display text-2xl font-semibold tracking-tight block">
                Khadeejah Fahm
              </span>
              <p className="mt-1.5 text-sm text-[#B58B6A]">
                Exploring Technology. Building Possibilities.
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="md:col-span-5 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-medium text-[#F3E9DC]/80"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#F3E9DC] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="md:col-span-2 flex items-center md:justify-end gap-3">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Khadeejah Fahm on LinkedIn"
              className="w-10 h-10 rounded-lg border border-[#F3E9DC]/15 flex items-center justify-center text-[#F3E9DC]/85 hover:text-[#F3E9DC] hover:border-[#B58B6A] transition-colors"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Khadeejah Fahm on GitHub"
                className="w-10 h-10 rounded-lg border border-[#F3E9DC]/15 flex items-center justify-center text-[#F3E9DC]/85 hover:text-[#F3E9DC] hover:border-[#B58B6A] transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email Khadeejah Fahm"
                className="w-10 h-10 rounded-lg border border-[#F3E9DC]/15 flex items-center justify-center text-[#F3E9DC]/85 hover:text-[#F3E9DC] hover:border-[#B58B6A] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Portfolio Data Tools */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F3E9DC]/65">
          <p>© {new Date().getFullYear()} Khadeejah Fahm. Personal Technology Portfolio.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExportJson}
              className="inline-flex items-center gap-1.5 hover:text-[#F3E9DC] transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export Portfolio JSON</span>
            </button>
            <button
              type="button"
              onClick={onResetDefaults}
              className="inline-flex items-center gap-1.5 hover:text-[#F3E9DC] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset to Defaults</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
