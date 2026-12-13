import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { LearningJourneySection } from './components/LearningJourneySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import {
  CertEditModal,
  LearningEditModal,
  ProfileEditModal,
  ProjectEditModal,
} from './components/PortfolioEditModals';
import { DEFAULT_PORTFOLIO_DATA } from './data/defaultPortfolio';
import type {
  CertificationItem,
  LearningEntry,
  PortfolioData,
  ProfileSettings,
  ProjectItem,
} from './types/portfolio';

const STORAGE_KEY = 'khadeejah_fahm_portfolio_v2';

function loadPortfolioData(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      profile: {
        ...DEFAULT_PORTFOLIO_DATA.profile,
        ...(parsed.profile || {}),
      },
      projects: Array.isArray(parsed.projects)
        ? parsed.projects
        : DEFAULT_PORTFOLIO_DATA.projects,
      certifications: Array.isArray(parsed.certifications)
        ? parsed.certifications
        : DEFAULT_PORTFOLIO_DATA.certifications,
      learningJourney: Array.isArray(parsed.learningJourney)
        ? parsed.learningJourney
        : DEFAULT_PORTFOLIO_DATA.learningJourney,
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export default function App() {
  const [data, setData] = useState<PortfolioData>(loadPortfolioData);
  const [editMode, setEditMode] = useState(false);

  // Modal states
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const [projectModalState, setProjectModalState] = useState<{
    open: boolean;
    project: ProjectItem | null;
  }>({ open: false, project: null });

  const [certModalState, setCertModalState] = useState<{
    open: boolean;
    cert: CertificationItem | null;
  }>({ open: false, cert: null });

  const [learningModalState, setLearningModalState] = useState<{
    open: boolean;
    entry: LearningEntry | null;
  }>({ open: false, entry: null });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [data]);

  const handleSaveProfile = (profile: ProfileSettings) => {
    setData((prev) => ({ ...prev, profile }));
  };

  const handleQuickUploadPortrait = (dataUrl: string) => {
    if (!dataUrl) return;
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, aboutImage: dataUrl },
    }));
  };

  const handleSaveProject = (project: ProjectItem) => {
    setData((prev) => {
      const exists = prev.projects.some((p) => p.id === project.id);
      return {
        ...prev,
        projects: exists
          ? prev.projects.map((p) => (p.id === project.id ? project : p))
          : [project, ...prev.projects],
      };
    });
  };

  const handleDeleteProject = (id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const handleSaveCertification = (cert: CertificationItem) => {
    setData((prev) => {
      const exists = prev.certifications.some((c) => c.id === cert.id);
      return {
        ...prev,
        certifications: exists
          ? prev.certifications.map((c) => (c.id === cert.id ? cert : c))
          : [cert, ...prev.certifications],
      };
    });
  };

  const handleQuickUploadCertificate = (certId: string, dataUrl: string) => {
    if (!dataUrl) return;
    setData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) =>
        c.id === certId ? { ...c, image: dataUrl } : c
      ),
    }));
  };

  const handleDeleteCertification = (id: string) => {
    setData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
  };

  const handleSaveLearningEntry = (entry: LearningEntry) => {
    setData((prev) => {
      const exists = prev.learningJourney.some((e) => e.id === entry.id);
      return {
        ...prev,
        learningJourney: exists
          ? prev.learningJourney.map((e) => (e.id === entry.id ? entry : e))
          : [entry, ...prev.learningJourney],
      };
    });
  };

  const handleDeleteLearningEntry = (id: string) => {
    setData((prev) => ({
      ...prev,
      learningJourney: prev.learningJourney.filter((e) => e.id !== id),
    }));
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'khadeejah-fahm-portfolio.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleResetDefaults = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setData(DEFAULT_PORTFOLIO_DATA);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3E9DC] text-[#301912]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#301912] focus:text-[#F3E9DC] focus:rounded-lg text-xs font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection
          editMode={editMode}
          onToggleEditMode={() => setEditMode((prev) => !prev)}
        />

        <AboutSection
          aboutImage={data.profile.aboutImage}
          aboutSecondaryImage={data.profile.aboutSecondaryImage}
          editMode={editMode}
          onEditProfile={() => setProfileModalOpen(true)}
          onQuickUploadPortrait={handleQuickUploadPortrait}
        />

        <SkillsSection />

        <ProjectsSection
          projects={data.projects}
          editMode={editMode}
          onSelectProject={(project) => setSelectedProject(project)}
          onEditProject={(project) => setProjectModalState({ open: true, project })}
          onAddProject={() => setProjectModalState({ open: true, project: null })}
        />

        <CertificationsSection
          certifications={data.certifications}
          linkedinUrl={data.profile.linkedinUrl}
          editMode={editMode}
          onEditCertification={(cert) => setCertModalState({ open: true, cert })}
          onAddCertification={() => setCertModalState({ open: true, cert: null })}
          onQuickUploadCertificate={handleQuickUploadCertificate}
        />

        <LearningJourneySection
          entries={data.learningJourney}
          editMode={editMode}
          onAddEntry={() => setLearningModalState({ open: true, entry: null })}
          onEditEntry={(entry) => setLearningModalState({ open: true, entry })}
        />

        <ContactSection
          profile={data.profile}
          onEditProfile={() => setProfileModalOpen(true)}
        />
      </main>

      <Footer
        profile={data.profile}
        onExportJson={handleExportJson}
        onResetDefaults={handleResetDefaults}
      />

      {/* Detail & Edit Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onEdit={(project) => setProjectModalState({ open: true, project })}
      />

      <ProfileEditModal
        open={profileModalOpen}
        profile={data.profile}
        onClose={() => setProfileModalOpen(false)}
        onSave={handleSaveProfile}
      />

      <ProjectEditModal
        open={projectModalState.open}
        project={projectModalState.project}
        onClose={() => setProjectModalState({ open: false, project: null })}
        onSave={handleSaveProject}
        onDelete={handleDeleteProject}
      />

      <CertEditModal
        open={certModalState.open}
        cert={certModalState.cert}
        onClose={() => setCertModalState({ open: false, cert: null })}
        onSave={handleSaveCertification}
        onDelete={handleDeleteCertification}
      />

      <LearningEditModal
        open={learningModalState.open}
        entry={learningModalState.entry}
        onClose={() => setLearningModalState({ open: false, entry: null })}
        onSave={handleSaveLearningEntry}
        onDelete={handleDeleteLearningEntry}
      />
    </div>
  );
}
