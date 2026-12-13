import React, { useMemo, useState } from 'react';
import { Pencil, Plus, Terminal } from 'lucide-react';
import type { LearningArea, LearningEntry, TechLogoKey } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';
import { TechLogo } from './TechLogos';

interface LearningJourneySectionProps {
  entries: LearningEntry[];
  editMode: boolean;
  onAddEntry: () => void;
  onEditEntry: (entry: LearningEntry) => void;
}

const LEARNING_AREAS: Array<'All' | LearningArea> = [
  'All',
  'Python Programming',
  'Data Analysis',
  'Machine Learning',
  'Applied Cryptography',
  'AI Tools & Automation',
  'Practical Experiments',
];

const AREA_LOGO_MAP: Record<LearningArea, TechLogoKey> = {
  'Python Programming': 'python',
  'Data Analysis': 'pandas',
  'Machine Learning': 'ml',
  'Applied Cryptography': 'cryptography',
  'AI Tools & Automation': 'automation',
  'Practical Experiments': 'computing',
};

export const LearningJourneySection: React.FC<LearningJourneySectionProps> = ({
  entries,
  editMode,
  onAddEntry,
  onEditEntry,
}) => {
  const [selectedArea, setSelectedArea] = useState<'All' | LearningArea>('All');

  const filteredEntries = useMemo(() => {
    if (selectedArea === 'All') return entries;
    return entries.filter((entry) => entry.area === selectedArea);
  }, [entries, selectedArea]);

  return (
    <section
      id="learning-journey"
      className="py-20 lg:py-28 border-b border-[#301912]/12 bg-[#FAF5EE]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Visual Editorial Banner + Header Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[#805A43]">
              Continuous Growth &amp; Practice
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#301912] text-balance">
              Currently Exploring
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A2C21]">
              A living timeline of my technical study—capturing dates, learning milestones, notes,
              and practical exercises as I deepen my understanding step by step.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={onAddEntry}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#301912] text-[#F3E9DC] rounded-lg hover:bg-[#4A2C21] transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Learning Milestone</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="group relative aspect-[16/9] rounded-2xl overflow-hidden border border-[#301912]/15 bg-[#301912]">
              <ResilientImage
                src="/src/assets/images/learning_journey_editorial_1797078613062.jpg"
                alt="Study desk with notebook cryptography sketches and data visualisation laptop screen"
                fallbackLabel="Continuous Study"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#301912]/85 via-[#301912]/30 to-transparent p-5">
                <p className="text-xs text-[#B58B6A] font-medium">
                  Active Practice Log
                </p>
                <p className="font-display text-xl text-[#F3E9DC] font-medium">
                  Notebooks, exercises, and continuous experimentation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Area Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter learning journey by focus area"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E8DAC8] rounded-xl mb-12 w-fit max-w-full"
        >
          {LEARNING_AREAS.map((area) => {
            const active = selectedArea === area;
            return (
              <button
                key={area}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedArea(area)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#301912] text-[#F3E9DC]'
                    : 'text-[#4A2C21] hover:text-[#301912]'
                }`}
              >
                {area}
              </button>
            );
          })}
        </div>

        {/* Visual Editorial Timeline */}
        {filteredEntries.length === 0 ? (
          <div className="rounded-2xl border border-[#301912]/12 bg-[#F3E9DC] p-10 text-center">
            <p className="text-sm text-[#4A2C21]">
              No milestones recorded in {selectedArea} yet. Click “Add Learning Milestone” to log
              one.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEntries.map((entry, idx) => {
              const logoKey = AREA_LOGO_MAP[entry.area] || 'computing';
              return (
                <article
                  key={entry.id}
                  className="flex flex-col justify-between rounded-2xl bg-[#F3E9DC] border border-[#301912]/12 p-6 sm:p-7"
                >
                  <div>
                    {/* Visual Thumbnail Header */}
                    <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#301912]/10">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-xl bg-[#FAF5EE] border border-[#301912]/12 flex items-center justify-center shrink-0">
                          <TechLogo logoKey={logoKey} className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="font-mono-tech text-xs text-[#805A43]">
                            {String(idx + 1).padStart(2, '0')}{' '}
                            <span aria-hidden="true">·</span> {entry.date}
                          </span>
                          <p className="text-sm font-semibold text-[#4A2C21]">
                            {entry.area}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onEditEntry(entry)}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors shrink-0 ${
                          editMode
                            ? 'px-3 py-1.5 rounded-md bg-[#301912]/8 text-[#301912] hover:bg-[#301912]/15'
                            : 'text-[#805A43] hover:text-[#301912]'
                        }`}
                      >
                        <Pencil className="w-3 h-3" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold text-[#301912]">
                      {entry.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A2C21]">
                      {entry.notes}
                    </p>
                  </div>

                  {/* Practical Exercise Footer */}
                  <div className="mt-5 rounded-xl bg-[#FAF5EE] border border-[#301912]/10 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#301912]">
                      <Terminal className="w-3.5 h-3.5 text-[#805A43]" aria-hidden="true" />
                      <span>Practical Exercise</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A2C21]">
                      {entry.exercise}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
