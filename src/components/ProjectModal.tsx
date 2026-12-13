import React, { useEffect } from 'react';
import { ExternalLink, Github, Pencil, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onEdit: (project: ProjectItem) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onEdit,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const isCryptoProject = project.id === 'applied-cryptography';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 bg-[#301912]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF5EE] text-[#301912] rounded-2xl border border-[#301912]/20 max-w-4xl w-full overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#301912]/12">
          <div>
            <p className="text-xs text-[#805A43]">
              <span className="font-medium text-[#4A2C21]">{project.category}</span>{' '}
              <span aria-hidden="true">·</span> <span>{project.status}</span>{' '}
              <span aria-hidden="true">·</span>{' '}
              <span className="font-medium text-[#301912]">
                {project.visualType === 'screenshot'
                  ? 'Actual Project Screenshot'
                  : 'Illustrative Concept Visual'}
              </span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-3xl font-semibold text-[#301912]"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 rounded-lg border border-[#301912]/15 flex items-center justify-center text-[#301912] hover:bg-[#301912]/5 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Showcase */}
        <div
          className={`grid gap-4 p-6 bg-[#E8DAC8]/55 border-b border-[#301912]/12 ${
            project.secondaryImage || isCryptoProject ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#301912] border border-[#301912]/15">
            <ResilientImage
              src={project.image}
              alt={`${project.title} primary visual`}
              fallbackLabel={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {project.secondaryImage && (
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#301912] border border-[#301912]/15">
              <ResilientImage
                src={project.secondaryImage}
                alt={`${project.title} supporting architectural visual`}
                fallbackLabel="Architecture Visual"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {isCryptoProject && !project.secondaryImage && (
            <div className="aspect-[4/3] rounded-xl bg-[#301912] text-[#F3E9DC] border border-[#301912]/15 p-5 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#B58B6A] font-medium">
                  Encryption &amp; Decryption Flow Diagram
                </p>
                <p className="mt-1 font-display text-xl font-medium">
                  Symmetric Key Transformation Cycle
                </p>
              </div>
              <svg
                viewBox="0 0 360 140"
                className="w-full h-auto my-2"
                role="img"
                aria-label="Diagram illustrating plaintext encrypted with a key into ciphertext, then decrypted back to plaintext"
              >
                <rect x="8" y="42" width="84" height="50" rx="8" fill="#4A2C21" stroke="#B58B6A" strokeWidth="1.2" />
                <text x="50" y="65" textAnchor="middle" fill="#F3E9DC" fontSize="11" fontWeight="600">Plaintext</text>
                <text x="50" y="81" textAnchor="middle" fill="#B58B6A" fontSize="9" fontFamily="monospace">"HELLO"</text>

                <path d="M94 67h34" stroke="#B58B6A" strokeWidth="1.6" />
                <polygon points="128,67 122,63 122,71" fill="#B58B6A" />

                <rect x="132" y="28" width="96" height="78" rx="10" fill="#24120D" stroke="#F3E9DC" strokeOpacity="0.35" strokeWidth="1.2" />
                <text x="180" y="53" textAnchor="middle" fill="#B58B6A" fontSize="10" fontWeight="600">Cipher Logic</text>
                <text x="180" y="72" textAnchor="middle" fill="#F3E9DC" fontSize="10" fontFamily="monospace">+ Secret Key</text>
                <text x="180" y="90" textAnchor="middle" fill="#B58B6A" fontSize="9">Encrypt / Decrypt</text>

                <path d="M230 67h34" stroke="#B58B6A" strokeWidth="1.6" />
                <polygon points="264,67 258,63 258,71" fill="#B58B6A" />

                <rect x="268" y="42" width="84" height="50" rx="8" fill="#4A2C21" stroke="#B58B6A" strokeWidth="1.2" />
                <text x="310" y="65" textAnchor="middle" fill="#F3E9DC" fontSize="11" fontWeight="600">Ciphertext</text>
                <text x="310" y="81" textAnchor="middle" fill="#B58B6A" fontSize="9" fontFamily="monospace">"KHOOR"</text>
              </svg>
              <p className="text-[11px] text-[#F3E9DC]/70 font-mono-tech">
                Illustrative cryptographic exercise diagram
              </p>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h4 className="text-xs font-semibold text-[#805A43] uppercase tracking-wider">
              Overview
            </h4>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#4A2C21]">
              {project.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#301912]/10">
            <div>
              <h4 className="text-xs font-semibold text-[#301912]">My Contribution</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#4A2C21]">
                {project.contribution}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#301912]">Technologies Used</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#4A2C21]">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>

          {project.highlights.length > 0 && (
            <div className="pt-5 border-t border-[#301912]/10">
              <h4 className="text-xs font-semibold text-[#301912]">
                Key Learning Highlights
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-[#4A2C21]">
                {project.highlights.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span className="font-mono-tech text-xs text-[#805A43] mt-0.5">
                      0{index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Footer Actions */}
          <div className="pt-5 border-t border-[#301912]/12 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#301912] text-[#F3E9DC] rounded-lg hover:bg-[#4A2C21] transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>Open GitHub Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#E8DAC8] text-[#4A2C21] rounded-lg">
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub Repository Placeholder (Not Linked Yet)</span>
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(project);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border border-[#301912]/25 text-[#301912] rounded-lg hover:bg-[#301912]/5 transition-colors"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Edit Info / Upload Screenshot</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
