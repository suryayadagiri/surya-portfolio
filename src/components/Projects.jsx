import { useState } from 'react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';
import { IconArrowRight } from './Icons';

function ProjectVisual({ type, id }) {
  const patId = `dots-${id}`;
  if (type === 'secure') {
    return (
      <svg viewBox="0 0 320 176" className="project-svg" fill="none">
        <defs>
          <pattern id={patId} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill="currentColor" opacity="0.22" />
          </pattern>
        </defs>
        <rect width="320" height="176" fill={`url(#${patId})`} />
        <path
          d="M96 42H80V58M224 42H240V58M96 134H80V118M224 134H240V118"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse
          cx="160"
          cy="88"
          rx="34"
          ry="42"
          stroke="var(--accent)"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          opacity="0.65"
        />
        <path
          d="M138 78L160 66L182 78L174 108L160 118L146 108L138 78Z"
          stroke="var(--accent)"
          strokeWidth="1.2"
          opacity="0.7"
        />
        <path
          d="M138 78H182M160 66V118M146 108L160 92L174 108"
          stroke="var(--accent)"
          strokeWidth="1"
          opacity="0.45"
        />
        <circle cx="147" cy="78" r="2.8" fill="var(--accent)" />
        <circle cx="173" cy="78" r="2.8" fill="var(--accent)" />
        <circle cx="160" cy="92" r="2.8" fill="var(--accent)" />
        <circle cx="160" cy="66" r="2.2" fill="var(--accent)" opacity="0.8" />
        <circle cx="160" cy="118" r="2.2" fill="var(--accent)" opacity="0.8" />
        <circle cx="146" cy="108" r="2" fill="var(--accent)" opacity="0.7" />
        <circle cx="174" cy="108" r="2" fill="var(--accent)" opacity="0.7" />
        <rect x="20" y="72" width="44" height="10" rx="5" fill="var(--accent)" opacity="0.14" />
        <rect x="20" y="88" width="32" height="10" rx="5" fill="var(--accent)" opacity="0.22" />
        <rect x="256" y="72" width="44" height="10" rx="5" fill="var(--accent)" opacity="0.22" />
        <rect x="268" y="88" width="32" height="10" rx="5" fill="var(--accent)" opacity="0.14" />
        <line x1="92" y1="92" x2="228" y2="92" stroke="var(--warm)" strokeWidth="1.3" opacity="0.75" />
      </svg>
    );
  }
  if (type === 'vision') {
    return (
      <svg viewBox="0 0 320 176" className="project-svg" fill="none">
        <defs>
          <pattern id={patId} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill="currentColor" opacity="0.22" />
          </pattern>
        </defs>
        <rect width="320" height="176" fill={`url(#${patId})`} />
        <path d="M50 162L134 38M270 162L186 38" stroke="currentColor" strokeWidth="1.2" opacity="0.22" />
        <path d="M160 40V162" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="6 7" opacity="0.4" />
        <rect
          x="94"
          y="48"
          width="132"
          height="74"
          rx="6"
          stroke="var(--accent)"
          strokeWidth="1.8"
          fill="var(--accent)"
          fillOpacity="0.06"
        />
        <path d="M116 96L128 74H192L204 96V110H116V96Z" stroke="var(--accent)" strokeWidth="1.4" opacity="0.85" />
        <circle cx="134" cy="110" r="5" stroke="var(--accent)" strokeWidth="1.4" fill="var(--surface)" />
        <circle cx="186" cy="110" r="5" stroke="var(--accent)" strokeWidth="1.4" fill="var(--surface)" />
        <rect x="132" y="132" width="56" height="18" rx="4" stroke="var(--warm)" strokeWidth="1.5" fill="var(--surface)" />
        <line x1="140" y1="141" x2="180" y2="141" stroke="var(--warm)" strokeWidth="2" strokeDasharray="5 3" />
        <rect x="94" y="30" width="54" height="16" rx="4" fill="var(--accent)" />
        <rect x="102" y="36.5" width="38" height="3" rx="1.5" fill="var(--surface)" />
        <path
          d="M238 96H272M264 88L272 96L264 104"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 176" className="project-svg" fill="none">
      <defs>
        <pattern id={patId} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="currentColor" opacity="0.22" />
        </pattern>
      </defs>
      <rect width="320" height="176" fill={`url(#${patId})`} />
      <path d="M84 52C116 52 124 88 156 88" stroke="var(--accent)" strokeWidth="1.4" opacity="0.55" />
      <path d="M84 88H156" stroke="var(--accent)" strokeWidth="1.4" opacity="0.55" />
      <path d="M84 124C116 124 124 88 156 88" stroke="var(--accent)" strokeWidth="1.4" opacity="0.55" />
      <rect x="34" y="40" width="50" height="24" rx="12" stroke="var(--accent)" strokeWidth="1.3" fill="var(--surface)" />
      <rect x="46" y="50" width="26" height="4" rx="2" fill="var(--accent)" opacity="0.65" />
      <rect x="34" y="76" width="50" height="24" rx="12" stroke="var(--accent)" strokeWidth="1.3" fill="var(--surface)" />
      <path d="M47 88V84M53 93V83M59 90V86M65 92V84M71 89V87" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="34" y="112" width="50" height="24" rx="12" stroke="var(--accent)" strokeWidth="1.3" fill="var(--surface)" />
      <circle cx="59" cy="124" r="6" stroke="var(--accent)" strokeWidth="1.3" />
      <circle cx="57" cy="122.5" r="0.9" fill="var(--accent)" />
      <circle cx="61" cy="122.5" r="0.9" fill="var(--accent)" />
      <path d="M56.5 126C57.7 127.4 60.3 127.4 61.5 126" stroke="var(--accent)" strokeWidth="1" strokeLinecap="round" />
      <circle cx="176" cy="88" r="24" fill="var(--accent)" fillOpacity="0.12" stroke="var(--accent)" strokeWidth="1.5" />
      <circle cx="176" cy="88" r="12" fill="var(--accent)" fillOpacity="0.22" />
      <path d="M167 88H171L174 80L178 96L181 88H185" stroke="var(--warm)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M200 88H222" stroke="var(--accent)" strokeWidth="1.4" opacity="0.65" />
      <rect x="222" y="66" width="66" height="44" rx="12" stroke="var(--accent)" strokeWidth="1.4" fill="var(--surface)" />
      <rect x="234" y="79" width="42" height="4.5" rx="2.25" fill="var(--accent)" opacity="0.7" />
      <rect x="234" y="89" width="28" height="4.5" rx="2.25" fill="var(--accent)" opacity="0.35" />
    </svg>
  );
}

export default function Projects({ onOpenProject }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  const handleSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="section-kicker mono">04 &mdash; Projects</p>
            <h2 className="section-title">Selected Work</h2>
          </div>
          <p className="section-sub">
            Filter by domain or open any card for full technical highlights and keyboard navigation.
          </p>
        </div>

        <div className="filter-bar reveal" role="tablist" aria-label="Filter projects">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === f.id}
              className={`filter-pill${activeFilter === f.id ? ' active' : ''}`}
              onClick={() => setActiveFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="card project-card spotlight-card"
              onPointerMove={handleSpotlight}
            >
              <div
                className="project-visual"
                onClick={() => onOpenProject(project.id)}
                role="button"
                tabIndex={0}
                aria-label={`Open details for ${project.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProject(project.id);
                  }
                }}
              >
                <ProjectVisual type={project.visualType} id={project.id} />
                <span className="pv-label mono">{project.visualLabel}</span>
              </div>

              <div className="project-content">
                <div className="project-top">
                  <span className="project-index mono">{project.num}</span>
                  <span className="project-category mono">{project.category}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="project-summary">{project.shortDesc}</p>
                <ul className="tag-list compact">
                  {project.cardTags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <button
                  className="project-details-btn"
                  type="button"
                  onClick={() => onOpenProject(project.id)}
                >
                  <span>View case details</span>
                  <IconArrowRight />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
