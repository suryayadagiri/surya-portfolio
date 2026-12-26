import { useEffect } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { IconArrowLeft, IconArrowRight, IconClose } from './Icons';

export default function ProjectModal({ projectId, onClose, onSelect }) {
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  const project = index >= 0 ? PROJECTS[index] : null;

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const next = PROJECTS[(index + 1) % PROJECTS.length];
        onSelect(next.id);
      }
      if (e.key === 'ArrowLeft') {
        const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
        onSelect(prev.id);
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [project, index, onClose, onSelect]);

  if (!project) return null;

  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" key={project.id}>
        <button
          className="modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close project details"
        >
          <IconClose size={18} />
        </button>

        <p className="project-category mono">
          {project.num} &middot; {project.category}
        </p>
        <h3 id="modal-title">{project.title}</h3>

        <ul className="bullet-list">
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        <ul className="tag-list">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="modal-nav">
          <button
            type="button"
            className="modal-nav-btn"
            onClick={() => onSelect(prevProject.id)}
          >
            <IconArrowLeft size={14} />
            <span>Previous</span>
          </button>
          <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
            {index + 1} / {PROJECTS.length}
          </span>
          <button
            type="button"
            className="modal-nav-btn"
            onClick={() => onSelect(nextProject.id)}
          >
            <span>Next</span>
            <IconArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
