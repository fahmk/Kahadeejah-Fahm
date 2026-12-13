import React, { useState } from 'react';
import {
  Award,
  ExternalLink,
  Linkedin,
  Maximize2,
  Pencil,
  Plus,
  Upload,
  X,
} from 'lucide-react';
import type { CertificationItem } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';
import { IssuerEmblem } from './TechLogos';

interface CertificationsSectionProps {
  certifications: CertificationItem[];
  linkedinUrl: string;
  editMode: boolean;
  onEditCertification: (cert: CertificationItem) => void;
  onAddCertification: () => void;
  onQuickUploadCertificate: (certId: string, dataUrl: string) => void;
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  certifications,
  linkedinUrl,
  onEditCertification,
  onAddCertification,
  onQuickUploadCertificate,
}) => {
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);
  const [uploadError, setUploadError] = useState('');

  const handleUploadForCert = (
    certId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('Please upload a certificate image smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setUploadError('');
      onQuickUploadCertificate(certId, String(reader.result || ''));
    };
    reader.onerror = () => setUploadError('Unable to read the selected certificate image.');
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="certifications"
      className="py-20 lg:py-28 border-b border-[#301912]/12 bg-[#F3E9DC]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#805A43]">
              Verified Credentials &amp; Training
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#301912] text-balance">
              Certifications &amp; Credentials
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A2C21]">
              Verified credentials and structured learning completions from my LinkedIn
              profile. Upload your original certificate scans directly onto any card or add
              additional credentials as you earn them.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border border-[#301912]/30 text-[#301912] bg-[#FAF5EE] rounded-lg hover:bg-[#301912]/5 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
              <span>View LinkedIn Profile</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onAddCertification}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#301912] text-[#F3E9DC] rounded-lg hover:bg-[#4A2C21] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Credential</span>
            </button>
          </div>
        </div>

        {uploadError && (
          <p className="mb-6 text-xs font-medium text-[#805A43]">{uploadError}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col rounded-2xl bg-[#FAF5EE] border border-[#301912]/12 overflow-hidden"
            >
              {/* Certificate Image or Archival Placeholder Frame */}
              <div className="relative aspect-[4/3] bg-[#E8DAC8] border-b border-[#301912]/10 group overflow-hidden">
                {cert.image ? (
                  <>
                    <ResilientImage
                      src={cert.image}
                      alt={`${cert.courseName} certificate scan`}
                      fallbackLabel={cert.courseName}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-[#301912]/0 group-hover:bg-[#301912]/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F3E9DC] text-[#301912] text-xs font-semibold shadow-sm"
                      >
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-[#F3E9DC] via-[#FAF5EE] to-[#E8DAC8]">
                    {/* Inner Double Hairline Stationery Border */}
                    <div className="w-full h-full rounded-xl border border-[#301912]/18 p-4 flex flex-col items-center justify-center text-center bg-[#FAF5EE]/75">
                      <IssuerEmblem
                        issuerKey={cert.issuerKey}
                        provider={cert.provider}
                        className="w-11 h-11 mb-3"
                      />
                      <p className="font-display text-lg font-semibold text-[#301912] leading-snug max-w-[22ch]">
                        {cert.courseName}
                      </p>
                      <p className="mt-1 text-[11px] text-[#805A43]">
                        Original certificate image placeholder
                      </p>

                      <label className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#301912] text-[#F3E9DC] text-xs font-semibold hover:bg-[#4A2C21] cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Upload Certificate</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleUploadForCert(cert.id, e)}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Issuer Header with Emblem */}
                  <div className="flex items-start gap-3">
                    <IssuerEmblem
                      issuerKey={cert.issuerKey}
                      provider={cert.provider}
                      className="w-10 h-10"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#4A2C21] truncate">
                        {cert.provider}
                      </p>
                      <p className="font-mono-tech text-xs text-[#805A43] mt-0.5">
                        Issued {cert.completionDate}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#301912] leading-snug">
                    {cert.courseName}
                  </h3>

                  {cert.credentialId && (
                    <div className="mt-3 pt-3 border-t border-[#301912]/10">
                      <p className="text-[11px] font-semibold text-[#805A43]">
                        Credential ID
                      </p>
                      <p className="mt-0.5 font-mono-tech text-xs text-[#301912] break-all">
                        {cert.credentialId}
                      </p>
                    </div>
                  )}

                  {cert.skillsAcquired.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-[#301912]/10">
                      <p className="text-xs font-semibold text-[#301912]">Focus Areas</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A2C21]">
                        {cert.skillsAcquired.join(' · ')}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-[#301912]/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    {cert.image ? (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#301912] hover:text-[#805A43] transition-colors"
                      >
                        <Award className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Image</span>
                      </button>
                    ) : (
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#301912] hover:text-[#805A43] cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Upload Scan</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleUploadForCert(cert.id, e)}
                          className="sr-only"
                        />
                      </label>
                    )}

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#805A43] hover:text-[#301912]"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onEditCertification(cert)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-[#301912]/6 text-[#301912] hover:bg-[#301912]/12 transition-colors"
                  >
                    <Pencil className="w-3 h-3" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Uploaded Certificate */}
      {previewCert && previewCert.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
          className="fixed inset-0 z-50 bg-[#301912]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="bg-[#FAF5EE] rounded-2xl border border-[#301912]/20 max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#301912]/10">
              <div>
                <h3 id="cert-lightbox-title" className="font-display text-2xl font-semibold text-[#301912]">
                  {previewCert.courseName}
                </h3>
                <p className="text-xs text-[#805A43] mt-0.5">
                  {previewCert.provider} <span aria-hidden="true">·</span>{' '}
                  <span className="font-mono-tech">{previewCert.completionDate}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="w-10 h-10 rounded-lg border border-[#301912]/15 flex items-center justify-center text-[#301912] hover:bg-[#301912]/5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 bg-[#E8DAC8]/50">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#301912]/12 bg-[#FAF5EE]">
                <ResilientImage
                  src={previewCert.image}
                  alt={`${previewCert.courseName} full certificate`}
                  fallbackLabel={previewCert.courseName}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-[#4A2C21] space-y-1">
                  {previewCert.credentialId && (
                    <p>
                      <strong className="font-semibold text-[#301912]">Credential ID: </strong>
                      <span className="font-mono-tech">{previewCert.credentialId}</span>
                    </p>
                  )}
                  <p>
                    <strong className="font-semibold text-[#301912]">Focus Areas: </strong>
                    {previewCert.skillsAcquired.join(' · ')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const target = previewCert;
                    setPreviewCert(null);
                    onEditCertification(target);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#301912] text-[#F3E9DC] rounded-lg hover:bg-[#4A2C21]"
                >
                  <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Edit Details</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
