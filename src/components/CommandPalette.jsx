import { useEffect, useMemo, useRef, useState } from 'react';
import { NAV_ITEMS, PROFILE, PROJECTS } from '../data/portfolioData';
import { IconSearch } from './Icons';

export default function CommandPalette({
  open,
  onClose,
  onOpenProject,
  onToggleTheme,
  onCopy,
  theme,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const jumpActions = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Navigate',
      label: `Go to ${item.label}`,
      run: () => {
        const el = document.getElementById(item.id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projectActions = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      run: () => onOpenProject(p.id),
    }));

    const utilityActions = [
      {
        id: 'theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`,
        run: onToggleTheme,
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: `Copy email (${PROFILE.email})`,
        run: () => onCopy(PROFILE.email, 'Email'),
      },
      {
        id: 'copy-phone',
        group: 'Actions',
        label: `Copy phone (${PROFILE.phone})`,
        run: () => onCopy(PROFILE.phone, 'Phone'),
      },
      {
        id: 'github',
        group: 'Profiles',
        label: 'Open GitHub Profile',
        run: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'linkedin',
        group: 'Profiles',
        label: 'Open LinkedIn Profile',
        run: () => window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...jumpActions, ...projectActions, ...utilityActions];
  }, [onOpenProject, onToggleTheme, onCopy, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setTimeout(() => inputRef.current && inputRef.current.focus(), 10);

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const execute = (action) => {
    onClose();
    action.run();
  };

  const handleInputKey = (e) => {
    if (filtered.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      execute(filtered[activeIndex]);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-panel">
        <div className="cmd-search-row">
          <IconSearch size={16} />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Jump to a section, project, or action..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKey}
          />
          <kbd className="cmd-kbd">Esc</kbd>
        </div>

        <div className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <p className="cmd-empty">No matching commands found.</p>
          ) : (
            filtered.map((action, idx) => (
              <button
                key={action.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`cmd-item${idx === activeIndex ? ' active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => execute(action)}
              >
                <span>{action.label}</span>
                <span className="cmd-group mono">{action.group}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
