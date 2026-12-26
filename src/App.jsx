import { useCallback, useEffect, useRef, useState } from 'react';
import { EXPERIENCE, NAV_ITEMS } from './data/portfolioData';
import BackgroundCanvas from './components/BackgroundCanvas';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import CommandPalette from './components/CommandPalette';

export default function App() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
  );
  const [activeSection, setActiveSection] = useState('about');
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [activeExperienceId, setActiveExperienceId] = useState(EXPERIENCE[0].id);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState({ message: '', visible: false });
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2600);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('surya-portfolio-theme', next);
      } catch (e) {}
      return next;
    });
  }, []);

  const copyText = useCallback(
    async (value, label) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const helper = document.createElement('textarea');
          helper.value = value;
          helper.style.position = 'fixed';
          helper.style.opacity = '0';
          document.body.appendChild(helper);
          helper.select();
          document.execCommand('copy');
          helper.remove();
        }
        showToast(`${label} copied: ${value}`);
      } catch (e) {
        showToast('Could not copy automatically. Please copy manually.');
      }
    },
    [showToast]
  );

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSelectedProjectId(null);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Scroll reveal + active navigation tracking
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px' }
    );

    NAV_ITEMS.forEach((item) => {
      const sec = document.getElementById(item.id);
      if (sec) navObserver.observe(sec);
    });

    return () => {
      revealObserver.disconnect();
      navObserver.disconnect();
    };
  }, []);

  return (
    <>
      <BackgroundCanvas theme={theme} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="main">
        <Hero onCopy={copyText} />
        <About />
        <Skills
          onOpenProject={(id) => setSelectedProjectId(id)}
          onSelectExperience={(id) => setActiveExperienceId(id)}
        />
        <Experience activeId={activeExperienceId} onSelect={setActiveExperienceId} />
        <Projects onOpenProject={(id) => setSelectedProjectId(id)} />
        <Education />
        <Contact onCopy={copyText} onToast={showToast} />
      </main>

      <Footer />

      <ProjectModal
        projectId={selectedProjectId}
        onClose={() => setSelectedProjectId(null)}
        onSelect={(id) => setSelectedProjectId(id)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenProject={(id) => setSelectedProjectId(id)}
        onToggleTheme={toggleTheme}
        onCopy={copyText}
        theme={theme}
      />

      <div className={`toast${toast.visible ? ' visible' : ''}`} role="status" aria-live="polite">
        {toast.message}
      </div>
    </>
  );
}
