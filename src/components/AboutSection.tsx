import React, { useState } from 'react';
import { ArrowUpRight, Upload } from 'lucide-react';
import { CORE_INTERESTS } from '../data/defaultPortfolio';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  aboutImage: string;
  aboutSecondaryImage: string;
  editMode: boolean;
  onEditProfile: () => void;
  onQuickUploadPortrait: (dataUrl: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  aboutImage,
  aboutSecondaryImage,
  onEditProfile,
  onQuickUploadPortrait,
}) => {
  const [uploadError, setUploadError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('Please select an image smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setUploadError('');
      onQuickUploadPortrait(String(reader.result || ''));
    };
    reader.onerror = () => setUploadError('Could not read the selected image.');
    reader.readAsDataURL(file);
  };

  return (
    <section id="about" className="py-20 lg:py-28 border-b border-[#301912]/12 bg-[#FAF5EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Rich Portrait + Studio Composition Column */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Primary Prominent Portrait Placeholder */}
              <div className="group relative rounded-2xl overflow-hidden border border-[#301912]/15 bg-[#E8DAC8] aspect-[3/4]">
                <ResilientImage
                  src={aboutImage}
                  alt="Khadeejah Fahm — Professional Portrait Placeholder"
                  fallbackLabel="Khadeejah Fahm"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#301912]/85 via-[#301912]/35 to-transparent p-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#B58B6A] font-medium">Portrait Frame</p>
                    <p className="font-display text-lg text-[#F3E9DC] font-medium">
                      Khadeejah Fahm
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F3E9DC] text-[#301912] text-xs font-semibold hover:bg-[#E8DAC8] cursor-pointer transition-colors shrink-0">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              {/* Complementary Workspace Inset Card (Desktop & Tablet) */}
              <div className="hidden sm:block mt-4 rounded-xl overflow-hidden border border-[#301912]/15 bg-[#4A2C21] aspect-[16/9]">
                <ResilientImage
                  src={aboutSecondaryImage}
                  alt="Editorial workspace photography in dark walnut and soft ivory tones"
                  fallbackLabel="Technology Study Space"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {uploadError && (
              <p className="mt-2 text-xs text-[#805A43] font-medium">{uploadError}</p>
            )}

            <div className="mt-3 flex items-center justify-between text-xs text-[#805A43]">
              <span>
                Portrait Placeholder <span aria-hidden="true">·</span> Replace anytime
              </span>
              <button
                type="button"
                onClick={onEditProfile}
                className="inline-flex items-center gap-1 font-medium text-[#4A2C21] hover:text-[#301912] underline underline-offset-4"
              >
                <span>Edit via URL</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Editorial Narrative Column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[#805A43]">About Me</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#301912] text-balance">
              Beyond the Screen
            </h2>

            <div className="mt-8 space-y-5 text-base sm:text-[17px] leading-[1.75] text-[#4A2C21] max-w-2xl">
              <p>
                I’m Khadeejah Fahm. I have a strong curiosity about technology and how it can be
                used to solve problems, improve processes and create new possibilities.
              </p>
              <p>
                My interests span artificial intelligence, data science, programming, automation
                and computing.
              </p>
              <p>
                I enjoy exploring different technical subjects, learning how things work and
                applying what I learn through practical exercises and projects.
              </p>
              <p className="text-[#301912] font-medium">
                I believe in learning by doing, asking questions and continuously challenging
                myself to understand new concepts.
              </p>
            </div>

            {/* Clean Hairline Index of Core Interests (Zero Pills) */}
            <div className="mt-12 pt-8 border-t border-[#301912]/12">
              <h3 className="text-sm font-semibold text-[#301912] mb-5">
                Core Areas of Interest
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {CORE_INTERESTS.map((interest, index) => (
                  <div
                    key={interest}
                    className="flex items-baseline gap-3 py-2.5 border-b border-[#301912]/10"
                  >
                    <span className="font-mono-tech text-xs text-[#805A43]">
                      0{index + 1}
                    </span>
                    <span className="text-sm font-medium text-[#301912]">{interest}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
