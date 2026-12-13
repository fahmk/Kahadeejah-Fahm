import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Linkedin, Mail, Pencil, Send } from 'lucide-react';
import type { ProfileSettings } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';
import { TechLogo } from './TechLogos';

interface ContactSectionProps {
  profile: ProfileSettings;
  onEditProfile: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile,
  onEditProfile,
}) => {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setFeedback({
        type: 'error',
        text: 'Please complete your name, email address, and message.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          subject: subject.trim() || 'Portfolio Inquiry',
          message: message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(payload.error || 'Unable to send message right now.');
      }

      setFeedback({
        type: 'success',
        text:
          payload.message ||
          'Thank you for reaching out. Your message has been received.',
      });
      setName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setFeedback({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Something went wrong sending your message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#301912] text-[#F3E9DC] bg-espresso-grid"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Visual Showcase + Socials Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#B58B6A]">Contact</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F3E9DC] text-balance">
              Let’s Connect
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F3E9DC]/85 max-w-md">
              Interested in technology, exchanging ideas or collaborating on something interesting?
              I’d love to connect.
            </p>

            {/* Editorial Visual Motif */}
            <div className="mt-7 group aspect-[16/10] rounded-2xl overflow-hidden border border-[#F3E9DC]/15 bg-[#4A2C21]">
              <ResilientImage
                src="/src/assets/images/contact_studio_sculpture_1797078615064.jpg"
                alt="Minimalist bronze and dark chocolate interlocking geometric rings on ivory travertine"
                fallbackLabel="Let's Connect"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>

            {/* Social Links List */}
            <div className="mt-6 space-y-3.5">
              {/* LinkedIn */}
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#4A2C21]/75 border border-[#F3E9DC]/12 hover:border-[#B58B6A]/65 transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#301912] border border-[#B58B6A]/30 flex items-center justify-center shrink-0 text-[#B58B6A]">
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F3E9DC]">LinkedIn</p>
                    <p className="text-xs text-[#F3E9DC]/75 truncate">
                      linkedin.com/in/khadeejah-fahm-988140247
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="w-4 h-4 text-[#B58B6A] group-hover:translate-x-0.5 transition-transform shrink-0"
                  aria-hidden="true"
                />
              </a>

              {/* GitHub (Editable Placeholder with Official Octocat Logo) */}
              <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#4A2C21]/75 border border-[#F3E9DC]/12">
                {profile.githubUrl ? (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 min-w-0 flex-1 hover:opacity-90"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#301912] border border-[#B58B6A]/30 flex items-center justify-center shrink-0 text-[#F3E9DC]">
                      <TechLogo logoKey="github" className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F3E9DC]">GitHub</p>
                      <p className="text-xs text-[#F3E9DC]/75 truncate">{profile.githubUrl}</p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <div className="w-10 h-10 rounded-lg bg-[#301912] border border-[#B58B6A]/30 flex items-center justify-center shrink-0 text-[#F3E9DC]">
                      <TechLogo logoKey="github" className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F3E9DC]">GitHub</p>
                      <p className="text-xs text-[#B58B6A]">
                        Editable placeholder — add your GitHub URL
                      </p>
                    </div>
                  </div>
                )}
                <button
                  type="button"
                  onClick={onEditProfile}
                  aria-label="Edit GitHub link"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#301912] text-xs font-medium text-[#F3E9DC] hover:bg-[#805A43] transition-colors shrink-0"
                >
                  <Pencil className="w-3 h-3" aria-hidden="true" />
                  <span>Edit</span>
                </button>
              </div>

              {/* Email (Editable Placeholder) */}
              <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#4A2C21]/75 border border-[#F3E9DC]/12">
                {profile.email ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3.5 min-w-0 flex-1 hover:opacity-90"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#301912] border border-[#B58B6A]/30 flex items-center justify-center shrink-0 text-[#B58B6A]">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F3E9DC]">Email</p>
                      <p className="text-xs text-[#F3E9DC]/75 truncate">{profile.email}</p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <div className="w-10 h-10 rounded-lg bg-[#301912] border border-[#B58B6A]/30 flex items-center justify-center shrink-0 text-[#B58B6A]">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F3E9DC]">Email</p>
                      <p className="text-xs text-[#B58B6A]">
                        Editable placeholder — add your contact email
                      </p>
                    </div>
                  </div>
                )}
                <button
                  type="button"
                  onClick={onEditProfile}
                  aria-label="Edit email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#301912] text-xs font-medium text-[#F3E9DC] hover:bg-[#805A43] transition-colors shrink-0"
                >
                  <Pencil className="w-3 h-3" aria-hidden="true" />
                  <span>Edit</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#FAF5EE] text-[#301912] p-6 sm:p-8 lg:p-10 border border-[#F3E9DC]/15"
            >
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#301912]">
                Send a Message
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#4A2C21]">
                Have a question about a learning project or want to share a resource? Write below.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#301912] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Amina Yusuf"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20 text-[#301912] placeholder:text-[#805A43]/70 focus:outline-none focus:border-[#301912]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#301912] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20 text-[#301912] placeholder:text-[#805A43]/70 focus:outline-none focus:border-[#301912]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#301912] mb-1.5"
                >
                  Topic
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="AI, Data Science, Cryptography, or Collaboration"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20 text-[#301912] placeholder:text-[#805A43]/70 focus:outline-none focus:border-[#301912]"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#301912] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your message or idea..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20 text-[#301912] placeholder:text-[#805A43]/70 focus:outline-none focus:border-[#301912] resize-y"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`mt-5 p-3.5 rounded-lg text-xs font-medium flex items-start gap-2.5 border ${
                    feedback.type === 'success'
                      ? 'bg-[#F3E9DC] border-[#301912]/25 text-[#301912]'
                      : 'bg-[#4A2C21]/10 border-[#4A2C21]/30 text-[#4A2C21]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feedback.text}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#301912] text-[#F3E9DC] rounded-lg hover:bg-[#4A2C21] disabled:opacity-60 transition-colors min-h-[44px]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-xs font-medium text-[#805A43] hover:text-[#301912] underline underline-offset-4"
                  >
                    Or email directly
                  </a>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
