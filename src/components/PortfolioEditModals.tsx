import React, { useEffect, useState } from 'react';
import { Trash2, Upload, X } from 'lucide-react';
import type {
  CertificationItem,
  IssuerKey,
  LearningArea,
  LearningEntry,
  ProfileSettings,
  ProjectCategory,
  ProjectItem,
  ProjectVisualType,
} from '../types/portfolio';

function isSafeImageOrUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/src/assets/')) return true;
  if (trimmed.startsWith('data:image/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isSafeExternalUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

async function readImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (file.size > 2 * 1024 * 1024) {
      reject(new Error('Please choose an image under 2 MB.'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read the selected image file.'));
    reader.readAsDataURL(file);
  });
}

/* ---------------- Profile Editor Modal ---------------- */
interface ProfileEditModalProps {
  open: boolean;
  profile: ProfileSettings;
  onClose: () => void;
  onSave: (updated: ProfileSettings) => void;
}

export const ProfileEditModal: React.FC<ProfileEditModalProps> = ({
  open,
  profile,
  onClose,
  onSave,
}) => {
  const [aboutImage, setAboutImage] = useState(profile.aboutImage);
  const [githubUrl, setGithubUrl] = useState(profile.githubUrl);
  const [email, setEmail] = useState(profile.email);
  const [linkedinUrl, setLinkedinUrl] = useState(profile.linkedinUrl);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setAboutImage(profile.aboutImage);
      setGithubUrl(profile.githubUrl);
      setEmail(profile.email);
      setLinkedinUrl(profile.linkedinUrl);
      setError('');
    }
  }, [open, profile]);

  if (!open) return null;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readImageFile(file);
      setAboutImage(dataUrl);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load image.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSafeImageOrUrl(aboutImage)) {
      setError('Please enter a valid image URL or upload an image file.');
      return;
    }
    if (!isSafeExternalUrl(githubUrl) || !isSafeExternalUrl(linkedinUrl)) {
      setError('Links must start with https:// or http://');
      return;
    }
    onSave({
      ...profile,
      aboutImage: aboutImage.trim() || profile.aboutImage,
      githubUrl: githubUrl.trim(),
      email: email.trim(),
      linkedinUrl: linkedinUrl.trim() || profile.linkedinUrl,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
      className="fixed inset-0 z-50 bg-[#301912]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF5EE] text-[#301912] rounded-2xl border border-[#301912]/20 max-w-lg w-full p-6 sm:p-7 shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#301912]/12">
          <h3 id="edit-profile-title" className="font-display text-2xl font-semibold">
            Update Portrait &amp; Contact Links
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-lg border border-[#301912]/15 flex items-center justify-center hover:bg-[#301912]/5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="profile-photo-url">
              Portrait Photo URL or Upload
            </label>
            <div className="flex gap-2">
              <input
                id="profile-photo-url"
                type="text"
                value={aboutImage}
                onChange={(e) => setAboutImage(e.target.value)}
                placeholder="https://... or upload below"
                className="flex-1 px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[#E8DAC8] hover:bg-[#DFCCB5] cursor-pointer shrink-0">
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="profile-github">
              GitHub Profile URL
            </label>
            <input
              id="profile-github"
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/your-username"
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="profile-email">
              Contact Email Address
            </label>
            <input
              id="profile-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="profile-linkedin">
              LinkedIn Profile URL
            </label>
            <input
              id="profile-linkedin"
              type="url"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
            />
          </div>

          {error && <p className="text-xs font-medium text-[#805A43]">{error}</p>}

          <div className="pt-4 border-t border-[#301912]/12 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#301912]/20 hover:bg-[#301912]/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold rounded-lg bg-[#301912] text-[#F3E9DC] hover:bg-[#4A2C21]"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ---------------- Project Editor Modal ---------------- */
interface ProjectEditModalProps {
  open: boolean;
  project: ProjectItem | null;
  onClose: () => void;
  onSave: (project: ProjectItem) => void;
  onDelete?: (id: string) => void;
}

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Data Science / Machine Learning',
  'AI / Blockchain / Technology Concept',
  'Computing / Cybersecurity',
];

export const ProjectEditModal: React.FC<ProjectEditModalProps> = ({
  open,
  project,
  onClose,
  onSave,
  onDelete,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Data Science / Machine Learning');
  const [status, setStatus] = useState('');
  const [description, setDescription] = useState('');
  const [contribution, setContribution] = useState('');
  const [toolsText, setToolsText] = useState('');
  const [highlightsText, setHighlightsText] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [image, setImage] = useState('');
  const [visualType, setVisualType] = useState<ProjectVisualType>('concept');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (project) {
      setTitle(project.title);
      setCategory(project.category);
      setStatus(project.status);
      setDescription(project.description);
      setContribution(project.contribution);
      setToolsText(project.technologies.join(', '));
      setHighlightsText(project.highlights.join('\n'));
      setGithubUrl(project.githubUrl);
      setImage(project.image);
      setVisualType(project.visualType || 'concept');
    } else {
      setTitle('');
      setCategory('Data Science / Machine Learning');
      setStatus('Practical Learning Project');
      setDescription('');
      setContribution('');
      setToolsText('Python, Pandas');
      setHighlightsText('');
      setGithubUrl('');
      setImage('/src/assets/images/project_diabetes_dashboard_1797078614246.jpg');
      setVisualType('concept');
    }
    setError('');
  }, [open, project]);

  if (!open) return null;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readImageFile(file);
      setImage(dataUrl);
      setVisualType('screenshot');
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load image.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError('Project title and description are required.');
      return;
    }
    if (!isSafeImageOrUrl(image) || !isSafeExternalUrl(githubUrl)) {
      setError('URLs must be valid http(s) links.');
      return;
    }

    onSave({
      id: project?.id || `project-${Date.now()}`,
      title: title.trim(),
      category,
      status: status.trim() || 'Learning Exploration',
      description: description.trim(),
      contribution: contribution.trim() || 'Independent practical exploration and experimentation.',
      technologies: toolsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      highlights: highlightsText
        .split('\n')
        .map((h) => h.trim())
        .filter(Boolean),
      githubUrl: githubUrl.trim(),
      image: image.trim() || '/src/assets/images/project_diabetes_dashboard_1797078614246.jpg',
      secondaryImage: project?.secondaryImage,
      visualType,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-project-title"
      className="fixed inset-0 z-50 bg-[#301912]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF5EE] text-[#301912] rounded-2xl border border-[#301912]/20 max-w-2xl w-full p-6 sm:p-7 shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#301912]/12">
          <h3 id="edit-project-title" className="font-display text-2xl font-semibold">
            {project ? 'Edit Project Details' : 'Add New Project'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-lg border border-[#301912]/15 flex items-center justify-center hover:bg-[#301912]/5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="proj-title">
                Project Title
              </label>
              <input
                id="proj-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="proj-cat">
                Category
              </label>
              <select
                id="proj-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
              >
                {PROJECT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="proj-status">
                Project Status
              </label>
              <input
                id="proj-status"
                type="text"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="proj-github">
                GitHub Repository URL
              </label>
              <input
                id="proj-github"
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="proj-desc">
              Description
            </label>
            <textarea
              id="proj-desc"
              rows={2}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="proj-contrib">
              My Contribution
            </label>
            <textarea
              id="proj-contrib"
              rows={2}
              value={contribution}
              onChange={(e) => setContribution(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="proj-tools">
              Technologies Used (comma-separated)
            </label>
            <input
              id="proj-tools"
              type="text"
              value={toolsText}
              onChange={(e) => setToolsText(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="proj-highlights">
              Key Learning Highlights (one per line)
            </label>
            <textarea
              id="proj-highlights"
              rows={3}
              value={highlightsText}
              onChange={(e) => setHighlightsText(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1.5" htmlFor="proj-image">
                Cover Image / Screenshot Upload
              </label>
              <div className="flex gap-2">
                <input
                  id="proj-image"
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="flex-1 px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
                />
                <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[#E8DAC8] hover:bg-[#DFCCB5] cursor-pointer shrink-0">
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Upload</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="sr-only" />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="proj-visual-type">
                Visual Classification
              </label>
              <select
                id="proj-visual-type"
                value={visualType}
                onChange={(e) => setVisualType(e.target.value as ProjectVisualType)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
              >
                <option value="concept">Illustrative Concept Visual</option>
                <option value="screenshot">Actual Project Screenshot</option>
              </select>
            </div>
          </div>

          {error && <p className="text-xs font-medium text-[#805A43]">{error}</p>}

          <div className="pt-4 border-t border-[#301912]/12 flex items-center justify-between gap-3">
            {project && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(project.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg text-[#4A2C21] hover:bg-[#4A2C21]/10"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Delete</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#301912]/20 hover:bg-[#301912]/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold rounded-lg bg-[#301912] text-[#F3E9DC] hover:bg-[#4A2C21]"
              >
                Save Project
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ---------------- Certification Editor Modal ---------------- */
interface CertEditModalProps {
  open: boolean;
  cert: CertificationItem | null;
  onClose: () => void;
  onSave: (cert: CertificationItem) => void;
  onDelete?: (id: string) => void;
}

export const CertEditModal: React.FC<CertEditModalProps> = ({
  open,
  cert,
  onClose,
  onSave,
  onDelete,
}) => {
  const [courseName, setCourseName] = useState('');
  const [provider, setProvider] = useState('');
  const [issuerKey, setIssuerKey] = useState<IssuerKey>('custom');
  const [completionDate, setCompletionDate] = useState('');
  const [credentialId, setCredentialId] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [skillsText, setSkillsText] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (cert) {
      setCourseName(cert.courseName);
      setProvider(cert.provider);
      setIssuerKey(cert.issuerKey || 'custom');
      setCompletionDate(cert.completionDate);
      setCredentialId(cert.credentialId || '');
      setCredentialUrl(cert.credentialUrl || '');
      setSkillsText(cert.skillsAcquired.join(', '));
      setImage(cert.image);
    } else {
      setCourseName('');
      setProvider('');
      setIssuerKey('custom');
      setCompletionDate('');
      setCredentialId('');
      setCredentialUrl('');
      setSkillsText('');
      setImage('');
    }
    setError('');
  }, [open, cert]);

  if (!open) return null;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readImageFile(file);
      setImage(dataUrl);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load image.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseName.trim() || !provider.trim()) {
      setError('Credential title and issuing organisation are required.');
      return;
    }
    if (!isSafeImageOrUrl(image)) {
      setError('Certificate image must be a valid http(s) link or uploaded image.');
      return;
    }
    if (!isSafeExternalUrl(credentialUrl)) {
      setError('Credential URL must start with https:// or http://');
      return;
    }

    onSave({
      id: cert?.id || `cert-${Date.now()}`,
      courseName: courseName.trim(),
      provider: provider.trim(),
      issuerKey,
      completionDate: completionDate.trim() || 'Issued',
      credentialId: credentialId.trim() || undefined,
      credentialUrl: credentialUrl.trim() || undefined,
      skillsAcquired: skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      image: image.trim(),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-cert-title"
      className="fixed inset-0 z-50 bg-[#301912]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF5EE] text-[#301912] rounded-2xl border border-[#301912]/20 max-w-lg w-full p-6 sm:p-7 shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#301912]/12">
          <h3 id="edit-cert-title" className="font-display text-2xl font-semibold">
            {cert ? 'Edit Credential' : 'Add Credential'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-lg border border-[#301912]/15 flex items-center justify-center hover:bg-[#301912]/5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="cert-name">
              Credential / Course Title
            </label>
            <input
              id="cert-name"
              type="text"
              required
              value={courseName}
              onChange={(e) => setCourseName(e.target.value)}
              placeholder="e.g. AI Prompt Engineering"
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="cert-provider">
                Issuing Organisation
              </label>
              <input
                id="cert-provider"
                type="text"
                required
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                placeholder="e.g. The Hashgraph Association"
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="cert-date">
                Issue Date
              </label>
              <input
                id="cert-date"
                type="text"
                value={completionDate}
                onChange={(e) => setCompletionDate(e.target.value)}
                placeholder="e.g. August 2025"
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="cert-id">
                Credential ID (Optional)
              </label>
              <input
                id="cert-id"
                type="text"
                value={credentialId}
                onChange={(e) => setCredentialId(e.target.value)}
                placeholder="Paste verified ID if available"
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20 font-mono-tech"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="cert-url">
                Credential URL (Optional)
              </label>
              <input
                id="cert-url"
                type="url"
                value={credentialUrl}
                onChange={(e) => setCredentialUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="cert-skills">
              Focus Areas (comma-separated)
            </label>
            <input
              id="cert-skills"
              type="text"
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              placeholder="Python, Distributed Ledger, Prompt Engineering"
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="cert-image">
              Original Certificate Image (Upload or Clear)
            </label>
            <div className="flex gap-2">
              <input
                id="cert-image"
                type="text"
                value={image ? (image.startsWith('data:') ? 'Uploaded image ready' : image) : ''}
                onChange={(e) => setImage(e.target.value)}
                placeholder="Leave blank for archival placeholder or upload scan"
                className="flex-1 px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[#E8DAC8] hover:bg-[#DFCCB5] cursor-pointer shrink-0">
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Upload</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="sr-only" />
              </label>
              {image && (
                <button
                  type="button"
                  onClick={() => setImage('')}
                  className="px-2.5 py-2 text-xs font-medium rounded-lg border border-[#301912]/20 hover:bg-[#301912]/5 shrink-0"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {error && <p className="text-xs font-medium text-[#805A43]">{error}</p>}

          <div className="pt-4 border-t border-[#301912]/12 flex items-center justify-between gap-3">
            {cert && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(cert.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg text-[#4A2C21] hover:bg-[#4A2C21]/10"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Delete</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#301912]/20 hover:bg-[#301912]/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold rounded-lg bg-[#301912] text-[#F3E9DC] hover:bg-[#4A2C21]"
              >
                Save Credential
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ---------------- Learning Journey Editor Modal ---------------- */
interface LearningEditModalProps {
  open: boolean;
  entry: LearningEntry | null;
  onClose: () => void;
  onSave: (entry: LearningEntry) => void;
  onDelete?: (id: string) => void;
}

const LEARNING_AREAS: LearningArea[] = [
  'Python Programming',
  'Data Analysis',
  'Machine Learning',
  'Applied Cryptography',
  'AI Tools & Automation',
  'Practical Experiments',
];

export const LearningEditModal: React.FC<LearningEditModalProps> = ({
  open,
  entry,
  onClose,
  onSave,
  onDelete,
}) => {
  const [date, setDate] = useState('');
  const [area, setArea] = useState<LearningArea>('Python Programming');
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [exercise, setExercise] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (entry) {
      setDate(entry.date);
      setArea(entry.area);
      setTitle(entry.title);
      setNotes(entry.notes);
      setExercise(entry.exercise);
    } else {
      const today = new Date().toLocaleDateString('en-GB', {
        month: 'short',
        year: 'numeric',
      });
      setDate(today);
      setArea('Python Programming');
      setTitle('');
      setNotes('');
      setExercise('');
    }
    setError('');
  }, [open, entry]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !notes.trim()) {
      setError('Milestone title and learning notes are required.');
      return;
    }

    onSave({
      id: entry?.id || `lj-${Date.now()}`,
      date: date.trim() || 'Ongoing',
      area,
      title: title.trim(),
      notes: notes.trim(),
      exercise: exercise.trim() || 'Hands-on practice notebook and notes.',
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-learning-title"
      className="fixed inset-0 z-50 bg-[#301912]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF5EE] text-[#301912] rounded-2xl border border-[#301912]/20 max-w-lg w-full p-6 sm:p-7 shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#301912]/12">
          <h3 id="edit-learning-title" className="font-display text-2xl font-semibold">
            {entry ? 'Edit Learning Milestone' : 'Add Learning Milestone'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-lg border border-[#301912]/15 flex items-center justify-center hover:bg-[#301912]/5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="lj-date">
                Date / Period
              </label>
              <input
                id="lj-date"
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="e.g. Dec 2026"
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="lj-area">
                Focus Area
              </label>
              <select
                id="lj-area"
                value={area}
                onChange={(e) => setArea(e.target.value as LearningArea)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
              >
                {LEARNING_AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="lj-title">
              Milestone Title
            </label>
            <input
              id="lj-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Implemented symmetric key encryption exercise"
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="lj-notes">
              Learning Notes
            </label>
            <textarea
              id="lj-notes"
              rows={3}
              required
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What concepts did you explore and what clicked?"
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="lj-exercise">
              Practical Exercise
            </label>
            <input
              id="lj-exercise"
              type="text"
              value={exercise}
              onChange={(e) => setExercise(e.target.value)}
              placeholder="e.g. Built a Python script to test encryption & decryption"
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#F3E9DC] border border-[#301912]/20"
            />
          </div>

          {error && <p className="text-xs font-medium text-[#805A43]">{error}</p>}

          <div className="pt-4 border-t border-[#301912]/12 flex items-center justify-between gap-3">
            {entry && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(entry.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg text-[#4A2C21] hover:bg-[#4A2C21]/10"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Delete</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#301912]/20 hover:bg-[#301912]/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold rounded-lg bg-[#301912] text-[#F3E9DC] hover:bg-[#4A2C21]"
              >
                Save Milestone
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
