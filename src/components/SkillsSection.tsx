import React, { useState } from 'react';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/defaultPortfolio';
import type { SkillStage, TechLogoKey } from '../types/portfolio';
import { TechLogo } from './TechLogos';

const FEATURED_LOGOS: Array<{ key: TechLogoKey; label: string; context: string }> = [
  { key: 'python', label: 'Python', context: 'Core Language' },
  { key: 'numpy', label: 'NumPy', context: 'Numerical Arrays' },
  { key: 'pandas', label: 'Pandas', context: 'DataFrames' },
  { key: 'colab', label: 'Google Colab', context: 'Notebooks' },
  { key: 'ml', label: 'Machine Learning', context: 'Predictive Models' },
  { key: 'ai', label: 'Artificial Intelligence', context: 'AI Systems' },
  { key: 'github', label: 'GitHub', context: 'Code Repositories' },
  { key: 'cryptography', label: 'Cryptography', context: 'Ciphers & Keys' },
];

export const SkillsSection: React.FC = () => {
  const [stageFilter, setStageFilter] = useState<'all' | SkillStage>('all');

  return (
    <section id="skills" className="py-20 lg:py-28 border-b border-[#301912]/12 bg-[#F3E9DC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header & Stage Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#805A43]">
              Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#301912] text-balance">
              My Technical Toolkit
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A2C21]">
              An honest overview of the languages, libraries, and technical concepts I have
              practised through hands-on exercises alongside areas I am actively learning.
            </p>
          </div>

          {/* Interactive Stage Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by learning stage"
            className="inline-flex items-center gap-1 p-1 bg-[#E8DAC8] rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={stageFilter === 'all'}
              onClick={() => setStageFilter('all')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                stageFilter === 'all'
                  ? 'bg-[#301912] text-[#F3E9DC]'
                  : 'text-[#4A2C21] hover:text-[#301912]'
              }`}
            >
              All Skills
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={stageFilter === 'practised'}
              onClick={() => setStageFilter('practised')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                stageFilter === 'practised'
                  ? 'bg-[#301912] text-[#F3E9DC]'
                  : 'text-[#4A2C21] hover:text-[#301912]'
              }`}
            >
              Practised
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={stageFilter === 'learning'}
              onClick={() => setStageFilter('learning')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                stageFilter === 'learning'
                  ? 'bg-[#301912] text-[#F3E9DC]'
                  : 'text-[#4A2C21] hover:text-[#301912]'
              }`}
            >
              Currently Learning
            </button>
          </div>
        </div>

        {/* Recognisable Technology Logos Strip */}
        <div className="mb-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
          {FEATURED_LOGOS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center text-center p-4 rounded-xl bg-[#FAF5EE] border border-[#301912]/12 hover:border-[#805A43]/45 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-[#F3E9DC] border border-[#301912]/10 flex items-center justify-center mb-2.5 text-[#301912]">
                <TechLogo logoKey={item.key} className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-[#301912] leading-tight">
                {item.label}
              </span>
              <span className="mt-0.5 text-[11px] text-[#805A43]">{item.context}</span>
            </div>
          ))}
        </div>

        {/* Legend with explicit text + icons */}
        <div className="mb-8 flex flex-wrap items-center gap-6 text-xs text-[#4A2C21]">
          <div className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#301912]" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[#301912]">Practised</strong> — applied in
              guided labs, notebooks, or personal exercises
            </span>
          </div>
          <div className="inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#805A43]" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[#805A43]">Currently Learning</strong> —
              actively studying and experimenting
            </span>
          </div>
        </div>

        {/* 3 Category Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {SKILL_CATEGORIES.map((category) => {
            const visibleSkills =
              stageFilter === 'all'
                ? category.skills
                : category.skills.filter((s) => s.stage === stageFilter);

            const categoryLogo: TechLogoKey =
              category.id === 'programming-data'
                ? 'python'
                : category.id === 'artificial-intelligence'
                  ? 'ai'
                  : 'cryptography';

            return (
              <article
                key={category.id}
                className="flex flex-col rounded-2xl bg-[#FAF5EE] border border-[#301912]/12 p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#301912]/10">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#301912]">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A2C21]/90">
                      {category.summary}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-[#F3E9DC] border border-[#301912]/12 flex items-center justify-center shrink-0">
                    <TechLogo logoKey={categoryLogo} className="w-6 h-6" />
                  </div>
                </div>

                <ul className="mt-5 space-y-4 flex-1">
                  {visibleSkills.length === 0 ? (
                    <li className="py-6 text-xs text-[#805A43]">
                      No items match this filter in {category.title}.
                    </li>
                  ) : (
                    visibleSkills.map((skill) => {
                      const isPractised = skill.stage === 'practised';
                      return (
                        <li
                          key={skill.id}
                          className="pb-4 border-b border-[#301912]/8 last:border-b-0 last:pb-0"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="w-7 h-7 rounded-md bg-[#F3E9DC] border border-[#301912]/10 flex items-center justify-center shrink-0">
                                <TechLogo logoKey={skill.logoKey} className="w-4 h-4" />
                              </span>
                              <span className="text-sm font-semibold text-[#301912] truncate">
                                {skill.name}
                              </span>
                            </div>
                            <span
                              className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                                isPractised ? 'text-[#301912]' : 'text-[#805A43]'
                              }`}
                            >
                              {isPractised ? (
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              <span>
                                {isPractised ? 'Practised' : 'Currently Learning'}
                              </span>
                            </span>
                          </div>
                          <p className="mt-1.5 pl-9 text-xs leading-relaxed text-[#4A2C21]/85">
                            {skill.focus}
                          </p>
                        </li>
                      );
                    })
                  )}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
