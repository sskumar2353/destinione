import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AiStudioSection } from './components/AiStudioSection';
import { CredibilityStrip } from './components/CredibilityStrip';
import { DivisionsExplorer } from './components/DivisionsExplorer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MissionSection } from './components/MissionSection';
import { Navbar } from './components/Navbar';
import { TrialModal } from './components/TrialModal';
import { WhyChooseSection } from './components/WhyChooseSection';
import { WorkflowSection } from './components/WorkflowSection';
import { NAV_ITEMS } from './data/destinioneData';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [activeDivisionId, setActiveDivisionId] = useState('news');
  const [modalState, setModalState] = useState({
    open: false,
    category: 'Media',
    notes: '',
  });
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    const ids = ['hero', ...NAV_ITEMS.map((item) => item.id)];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 240) {
          setActiveSection('hero');
          return;
        }
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    const onTopCheck = () => {
      if (window.scrollY < 240) setActiveSection('hero');
    };

    sections.forEach((sec) => observer.observe(sec));
    window.addEventListener('scroll', onTopCheck, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onTopCheck);
    };
  }, []);

  const handleNavigate = (sectionId) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectDivisionAndScroll = (divisionId) => {
    setActiveDivisionId(divisionId);
    setActiveSection('ecosystem');
    const detail = document.getElementById('division-detail-panel') || document.getElementById('ecosystem');
    if (detail) detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openProjectModal = (category = 'Media', notes = '') => {
    lastTriggerRef.current = document.activeElement;
    setModalState({ open: true, category, notes });
  };

  const closeProjectModal = () => {
    setModalState((prev) => ({ ...prev, open: false }));
    requestAnimationFrame(() => {
      if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === 'function') {
        lastTriggerRef.current.focus();
      }
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="editorial-grid min-h-screen text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#A3FF12] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#041518]"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onStartProject={(cat) => openProjectModal(cat, '')}
        />

        <main id="main-content">
          <HeroSection
            onStartProject={(cat) => openProjectModal(cat, '')}
            onExplore={() => handleNavigate('ecosystem')}
          />

          <CredibilityStrip />

          <WorkflowSection />

          <AiStudioSection
            onSendBriefToProject={(cat, brief) => openProjectModal(cat, brief)}
          />

          <DivisionsExplorer
            activeDivisionId={activeDivisionId}
            onSelectDivision={(id) => setActiveDivisionId(id)}
            onTalkToTeam={(cat, divisionName) =>
              openProjectModal(cat, `Interested in ${divisionName}.`)
            }
          />

          <WhyChooseSection />

          <MissionSection />
        </main>

        <Footer
          onSelectDivision={handleSelectDivisionAndScroll}
          onStartProject={(cat) => openProjectModal(cat, '')}
        />

        <TrialModal
          isOpen={modalState.open}
          initialCategory={modalState.category}
          initialNotes={modalState.notes}
          onClose={closeProjectModal}
        />
      </div>
    </MotionConfig>
  );
}
