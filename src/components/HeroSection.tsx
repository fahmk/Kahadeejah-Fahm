import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code2, Cpu, Database, Lock, Pencil } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  editMode: boolean;
  onToggleEditMode: () => void;
}

const EXPLORATION_PILLARS = [
  {
    icon: Cpu,
    title: 'Artificial Intelligence & ML',
    detail: 'Predictive modelling concepts, supervised workflows, and AI automation.',
  },
  {
    icon: Database,
    title: 'Python & Data Science',
    detail: 'Structured dataset analysis with Pandas, NumPy, and Google Colab.',
  },
  {
    icon: Lock,
    title: 'Applied Cryptography',
    detail: 'Encryption, decryption, and cryptographic keys through code exercises.',
  },
  {
    icon: Code2,
    title: 'Computational Thinking',
    detail: 'Exploring how technical systems operate and solving problems practically.',
  },
];

const CODE_PREVIEWS = {
  data: {
    label: 'Data Exploration',
    filename: 'diabetes_exploration.py',
    lines: [
      'import pandas as pd',
      'import numpy as np',
      '',
      'df = pd.read_csv("dataset.csv")',
      'features = df.drop(columns=["Outcome"])',
      'summary = features.describe().round(2)',
    ],
  },
  crypto: {
    label: 'Applied Cryptography',
    filename: 'cipher_exercise.py',
    lines: [
      'def shift_text(text: str, key: int) -> str:',
      '    out = []',
      '    for ch in text:',
      '        base = ord("A") if ch.isupper() else ord("a")',
      '        out.append(chr((ord(ch) - base + key) % 26 + base) if ch.isalpha() else ch)',
      '    return "".join(out)',
    ],
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  editMode,
  onToggleEditMode,
}) => {
  const [activeTab, setActiveTab] = useState<'data' | 'crypto'>('data');
  const currentPreview = CODE_PREVIEWS[activeTab];

  return (
    <section
      id="home"
      className="relative bg-editorial-grid border-b border-[#301912]/12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#805A43] mb-5">
                Technology <span aria-hidden="true">·</span> Artificial Intelligence{' '}
                <span aria-hidden="true">·</span> Data Science <span aria-hidden="true">·</span>{' '}
                Computing <span aria-hidden="true">·</span> Innovation
              </p>

              <h1 className="font-display text-[clamp(2.5rem,4.3vw,4.15rem)] font-semibold leading-[1.06] tracking-tight text-[#301912] text-balance max-w-2xl">
                Curious Minds. Creative Thinking. Practical Technology.
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#4A2C21] max-w-xl">
                I’m Khadeejah Fahm, a technology enthusiast exploring artificial intelligence,
                data science, programming and computing. I enjoy learning, experimenting with new
                technologies and turning ideas into practical projects.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[#301912] text-[#F3E9DC] rounded-lg hover:bg-[#4A2C21] transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#301912]"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold border border-[#301912]/30 text-[#301912] rounded-lg hover:bg-[#301912]/6 transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#301912]"
                >
                  Get to Know Me
                </a>
              </div>
            </div>

            {/* Subtle Notebook Snippet Switcher */}
            <div className="mt-10 pt-7 border-t border-[#301912]/12">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="text-xs font-medium text-[#805A43]">
                  Practical Notebook Snippets
                </span>
                <div
                  role="tablist"
                  aria-label="Preview code exploration snippets"
                  className="inline-flex items-center gap-1 p-1 bg-[#E8DAC8]/70 rounded-lg"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'data'}
                    onClick={() => setActiveTab('data')}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === 'data'
                        ? 'bg-[#301912] text-[#F3E9DC]'
                        : 'text-[#4A2C21] hover:text-[#301912]'
                    }`}
                  >
                    Data Exploration
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'crypto'}
                    onClick={() => setActiveTab('crypto')}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === 'crypto'
                        ? 'bg-[#301912] text-[#F3E9DC]'
                        : 'text-[#4A2C21] hover:text-[#301912]'
                    }`}
                  >
                    Cipher Exercise
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-[#301912] text-[#F3E9DC] p-4 sm:p-5 border border-[#4A2C21]">
                <div className="flex items-center justify-between text-xs text-[#B58B6A] mb-2.5 font-mono-tech">
                  <span>{currentPreview.filename}</span>
                  <span>{currentPreview.label}</span>
                </div>
                <pre className="font-mono-tech text-xs sm:text-[13px] leading-relaxed text-[#F3E9DC]/90 overflow-x-auto">
                  <code>{currentPreview.lines.join('\n')}</code>
                </pre>
              </div>
            </div>
          </motion.div>

          {/* Right Multi-Layered Visual Composition Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-6 flex flex-col gap-4"
          >
            {/* Primary 3D-Inspired Technology Centerpiece */}
            <div className="group relative flex-1 min-h-[260px] sm:min-h-[320px] rounded-2xl overflow-hidden border border-[#301912]/15 bg-[#301912]">
              <ResilientImage
                src="/src/assets/images/hero_3d_digital_sculpt_1797078610761.jpg"
                alt="3D sculptural representation of smoked amber prisms, bronze neural arcs, and computational grid geometry"
                fallbackLabel="3D Computational Systems"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#301912]/90 via-[#301912]/40 to-transparent p-5 sm:p-6">
                <p className="text-xs text-[#B58B6A] font-medium tracking-wide">
                  AI, Data &amp; Computational Structures
                </p>
                <p className="mt-1 font-display text-xl sm:text-2xl text-[#F3E9DC] font-medium">
                  Exploring intelligent systems through curiosity and practical code.
                </p>
              </div>
            </div>

            {/* Dual Visual Strip: Workspace Photography + Abstract Digital Structure */}
            <div className="grid grid-cols-2 gap-4">
              <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#301912]/15 bg-[#4A2C21]">
                <ResilientImage
                  src="/src/assets/images/about_studio_workspace_1797078030648.jpg"
                  alt="Warm minimalist technology workspace with laptop and notebook"
                  fallbackLabel="Study Workspace"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#301912]/85 to-transparent p-3.5">
                  <p className="text-xs font-medium text-[#F3E9DC]">Hands-On Workspace</p>
                </div>
              </div>

              <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#301912]/15 bg-[#301912]">
                <ResilientImage
                  src="/src/assets/images/hero_tech_composition_1797078028481.jpg"
                  alt="Abstract digital lattice and orbital topology artwork"
                  fallbackLabel="Digital Topology"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#301912]/85 to-transparent p-3.5">
                  <p className="text-xs font-medium text-[#F3E9DC]">Abstract Systems</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Pillar Row Below Split */}
        <div className="mt-12 pt-10 border-t border-[#301912]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {EXPLORATION_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#FAF5EE] border border-[#301912]/12 flex items-center justify-center shrink-0 text-[#4A2C21]">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-[#301912]">{pillar.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A2C21]/85">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Workspace Portfolio Customisation Toolbar */}
        <div className="mt-8 pt-6 border-t border-[#301912]/10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#805A43]">
            Portfolio Owner Tools <span aria-hidden="true">·</span> Upload your own photos,
            certificates, project screenshots, and milestones anytime.
          </p>
          <button
            type="button"
            onClick={onToggleEditMode}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
              editMode
                ? 'bg-[#301912] text-[#F3E9DC] border-[#301912]'
                : 'bg-[#FAF5EE] text-[#301912] border-[#301912]/20 hover:border-[#301912]/40'
            }`}
          >
            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{editMode ? 'Exit Edit Mode' : 'Customise Portfolio'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
