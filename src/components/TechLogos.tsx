import React from 'react';
import type { IssuerKey, TechLogoKey } from '../types/portfolio';

interface TechLogoProps {
  logoKey: TechLogoKey;
  className?: string;
}

/**
 * Recognisable brand & technical vector logos styled harmoniously
 * with Khadeejah's warm chocolate & ivory palette or faithful multi-tone accents.
 */
export const TechLogo: React.FC<TechLogoProps> = ({ logoKey, className = 'w-6 h-6' }) => {
  switch (logoKey) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Python logo">
          <path
            fill="#3776AB"
            d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.045 1.045 0 1 1 0 2.09 1.045 1.045 0 0 1 0-2.09z"
          />
          <path
            fill="#FFD43B"
            d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.052-3.24 3.148v5.292S5.72 24 12.086 24zm3.206-1.85a1.045 1.045 0 1 1 0-2.09 1.045 1.045 0 0 1 0 2.09z"
          />
        </svg>
      );

    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="NumPy logo">
          <path
            fill="#4DABCF"
            d="M11.988 1.25 3.04 5.72v12.56l8.948 4.47V1.25z"
            opacity="0.9"
          />
          <path
            fill="#4D77CF"
            d="M12.012 1.25v21.5l8.948-4.47V5.72l-8.948-4.47z"
          />
          <path
            fill="#F3E9DC"
            d="M12 2.4 4.2 6.3l7.8 3.9 7.8-3.9L12 2.4z"
            opacity="0.35"
          />
          <path
            fill="#FFFFFF"
            d="M6.4 9.5v6.8l1.9.9v-3.8l2.5 5 1.9.9v-6.8l-1.9-.9v3.7l-2.5-4.9-1.9-.9z"
          />
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Pandas logo">
          <rect x="6" y="2" width="2.8" height="8" rx="0.6" fill="#301912" />
          <rect x="6" y="13.5" width="2.8" height="8" rx="0.6" fill="#301912" />
          <rect x="6" y="10.7" width="2.8" height="2.1" rx="0.4" fill="#E70488" />
          <rect x="10.6" y="5" width="2.8" height="17" rx="0.6" fill="#301912" />
          <rect x="15.2" y="11" width="2.8" height="8" rx="0.6" fill="#301912" />
          <rect x="15.2" y="2" width="2.8" height="5.5" rx="0.6" fill="#301912" />
          <rect x="15.2" y="8.2" width="2.8" height="2.1" rx="0.4" fill="#FFCA00" />
        </svg>
      );

    case 'colab':
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Google Colab logo">
          <path
            fill="#F9AB00"
            d="M4.54 9.46a5.48 5.48 0 0 0 0 7.76l1.79-1.79a2.95 2.95 0 0 1 0-4.18 2.95 2.95 0 0 1 4.18 0l1.79-1.79a5.48 5.48 0 0 0-7.76 0z"
          />
          <path
            fill="#E8710A"
            d="M10.51 15.43a2.95 2.95 0 0 1-4.18 0l-1.79 1.79a5.48 5.48 0 0 0 7.76-7.76l-1.79 1.79a2.95 2.95 0 0 1 0 4.18z"
          />
          <path
            fill="#E8710A"
            d="M19.46 9.46a5.48 5.48 0 0 0-7.76 0l1.79 1.79a2.95 2.95 0 0 1 4.18 4.18l1.79 1.79a5.48 5.48 0 0 0 0-7.76z"
          />
          <path
            fill="#F9AB00"
            d="M13.49 15.43a2.95 2.95 0 0 1 0-4.18l-1.79-1.79a5.48 5.48 0 0 0 7.76 7.76l-1.79-1.79a2.95 2.95 0 0 1-4.18 0z"
          />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="GitHub logo">
          <path
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 1.27a11 11 0 0 0-3.48 21.46c.55.09.73-.24.73-.53v-1.85c-3.03.66-3.67-1.45-3.67-1.45-.5-1.29-1.21-1.64-1.21-1.64-.98-.67.07-.66.07-.66 1.09.08 1.67 1.12 1.67 1.12.96 1.66 2.54 1.18 3.16.9.1-.7.38-1.18.69-1.45-2.42-.27-4.96-1.21-4.96-5.4 0-1.19.42-2.17 1.12-2.93-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3 1.12a10.4 10.4 0 0 1 5.5 0c2.08-1.42 3-1.12 3-1.12.6 1.51.22 2.63.11 2.91.7.76 1.12 1.74 1.12 2.93 0 4.2-2.55 5.13-4.98 5.39.39.34.74 1 .74 2.02v3c0 .29.18.63.74.53A11 11 0 0 0 12 1.27z"
          />
        </svg>
      );

    case 'ml':
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Machine Learning icon">
          <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <circle cx="5" cy="7" r="2" fill="#B58B6A" stroke="#301912" />
            <circle cx="5" cy="17" r="2" fill="#B58B6A" stroke="#301912" />
            <circle cx="12" cy="5" r="2" fill="#301912" />
            <circle cx="12" cy="12" r="2" fill="#301912" />
            <circle cx="12" cy="19" r="2" fill="#301912" />
            <circle cx="19" cy="12" r="2.2" fill="#805A43" stroke="#301912" />
            <path d="M7 7h3M7 7l3 5M7 17l3-5M7 17h3M14 5l3.2 5.5M14 12h2.8M14 19l3.2-5.5" />
          </g>
        </svg>
      );

    case 'ai':
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Artificial Intelligence icon">
          <rect
            x="6"
            y="6"
            width="12"
            height="12"
            rx="2.5"
            fill="#301912"
          />
          <rect
            x="9.2"
            y="9.2"
            width="5.6"
            height="5.6"
            rx="1"
            fill="#B58B6A"
          />
          <path
            stroke="#805A43"
            strokeWidth="1.7"
            strokeLinecap="round"
            d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"
          />
        </svg>
      );

    case 'cryptography':
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Applied Cryptography icon">
          <path
            fill="none"
            stroke="#301912"
            strokeWidth="1.7"
            strokeLinejoin="round"
            d="M12 2.5 4.5 5.8v5.5c0 4.9 3.2 9.2 7.5 10.5 4.3-1.3 7.5-5.6 7.5-10.5V5.8L12 2.5z"
          />
          <circle cx="12" cy="10.5" r="2.2" fill="#B58B6A" stroke="#301912" strokeWidth="1.4" />
          <path
            stroke="#301912"
            strokeWidth="1.6"
            strokeLinecap="round"
            d="M12 12.7v3.8M12 15h2"
          />
        </svg>
      );

    case 'analytics':
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Data Analytics icon">
          <rect x="3.5" y="13" width="3.5" height="7.5" rx="0.8" fill="#805A43" />
          <rect x="10.2" y="8" width="3.5" height="12.5" rx="0.8" fill="#4A2C21" />
          <rect x="17" y="4" width="3.5" height="16.5" rx="0.8" fill="#301912" />
          <path
            fill="none"
            stroke="#B58B6A"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 9.5 10.5 5 15 7.5 20 2.5"
          />
        </svg>
      );

    case 'dataviz':
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Data Visualisation icon">
          <circle cx="12" cy="12" r="8.5" fill="none" stroke="#301912" strokeWidth="1.7" />
          <path fill="#B58B6A" d="M12 3.5A8.5 8.5 0 0 1 20.5 12H12V3.5z" />
          <path fill="#4A2C21" d="M12 12h8.5A8.5 8.5 0 0 1 12 20.5V12z" opacity="0.8" />
        </svg>
      );

    case 'automation':
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="AI Automation icon">
          <circle cx="6.5" cy="7" r="2.5" fill="#B58B6A" stroke="#301912" strokeWidth="1.5" />
          <circle cx="17.5" cy="7" r="2.5" fill="#301912" />
          <circle cx="12" cy="17.5" r="2.5" fill="#805A43" stroke="#301912" strokeWidth="1.5" />
          <path
            fill="none"
            stroke="#301912"
            strokeWidth="1.6"
            strokeLinecap="round"
            d="M9 7h6M7.5 9.2 10.8 15.3M16.5 9.2 13.2 15.3"
          />
        </svg>
      );

    case 'computing':
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Computing icon">
          <rect x="3" y="4" width="18" height="12.5" rx="2" fill="none" stroke="#301912" strokeWidth="1.7" />
          <path stroke="#301912" strokeWidth="1.7" strokeLinecap="round" d="M8 20h8M12 16.5V20" />
          <path stroke="#805A43" strokeWidth="1.6" strokeLinecap="round" d="M7.5 9l2.5 1.8L7.5 12.5M12 12.5h4" />
        </svg>
      );
  }
};

interface IssuerEmblemProps {
  issuerKey: IssuerKey;
  provider: string;
  className?: string;
}

export const IssuerEmblem: React.FC<IssuerEmblemProps> = ({
  issuerKey,
  provider,
  className = 'w-10 h-10',
}) => {
  if (issuerKey === 'hashgraph') {
    // Recognisable geometric Hashgraph / Hedera H-bar mark
    return (
      <div
        className={`${className} rounded-xl bg-[#301912] text-[#F3E9DC] flex items-center justify-center shrink-0 border border-[#B58B6A]/30`}
        title={provider}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path
            fill="currentColor"
            d="M6.5 4.5h2.2v5.3h6.6V4.5h2.2v15h-2.2v-5.3H8.7v5.3H6.5v-15zm2.2 6.8v1.4h6.6v-1.4H8.7z"
          />
        </svg>
      </div>
    );
  }

  if (issuerKey === 'threshold') {
    return (
      <div
        className={`${className} rounded-xl bg-[#4A2C21] text-[#F3E9DC] flex items-center justify-center shrink-0 border border-[#B58B6A]/35`}
        title={provider}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path
            fill="none"
            stroke="#F3E9DC"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 7h14M12 7v11M7.5 18h9"
          />
          <circle cx="12" cy="7" r="1.8" fill="#B58B6A" />
        </svg>
      </div>
    );
  }

  if (issuerKey === 'awibi') {
    return (
      <div
        className={`${className} rounded-xl bg-[#805A43] text-[#F3E9DC] flex items-center justify-center shrink-0 border border-[#301912]/20`}
        title={provider}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path
            fill="none"
            stroke="#F3E9DC"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18 12 5.5 18 18M8.5 13.5h7"
          />
        </svg>
      </div>
    );
  }

  const initials = provider
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  return (
    <div
      className={`${className} rounded-xl bg-[#301912] text-[#F3E9DC] font-display text-sm font-semibold flex items-center justify-center shrink-0`}
      title={provider}
    >
      {initials || 'CR'}
    </div>
  );
};
