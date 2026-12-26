import { useState } from 'react';
import {
  EXPERIENCE,
  PROJECTS,
  SKILL_CONTEXT,
  SKILL_GROUPS,
  SOFT_SKILLS,
} from '../data/portfolioData';
import { IconArrowRight, SkillIcon } from './Icons';

const FILTER_OPTIONS = [{ id: 'all', label: 'All Skills' }, ...SKILL_GROUPS.map((g) => ({ id: g.id, label: g.title }))];

export default function Skills({ onOpenProject, onSelectExperience }) {
  const [filter, setFilter] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState('Python');

  const visibleGroups =
    filter === 'all' ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.id === filter);

  const info = SKILL_CONTEXT[selectedSkill];
  const matchedProjects = info
    ? info.projects.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean)
    : [];
  const matchedExp = info
    ? info.experience.map((id) => EXPERIENCE.find((e) => e.id === id)).filter(Boolean)
    : [];

  const handleSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="section-kicker mono">02 &mdash; Skills</p>
            <h2 className="section-title">Technical Toolkit</h2>
          </div>
          <p className="section-sub">
            Click any skill pill below to see where it connects across my projects and internships.
          </p>
        </div>

        <div className="filter-bar reveal" role="tablist" aria-label="Filter skill categories">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={filter === opt.id}
              className={`filter-pill${filter === opt.id ? ' active' : ''}`}
              onClick={() => setFilter(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="bento-skills">
          {visibleGroups.map((group) => (
            <article
              key={group.id}
              className={`card bento-card spotlight-card${filter === 'all' && group.wide ? ' bento-wide' : ''}`}
              onPointerMove={handleSpotlight}
            >
              <div className="bento-top">
                <span className="skill-icon">
                  <SkillIcon name={group.icon} />
                </span>
                <span className="bento-num mono">{group.num}</span>
              </div>
              <h3>{group.title}</h3>
              <p className="bento-desc">{group.description}</p>
              <div className="tag-list">
                {group.items.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`skill-btn${selectedSkill === item ? ' selected' : ''}`}
                    onClick={() => setSelectedSkill(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>

        {info && (
          <div className="skill-inspector" key={selectedSkill} role="status" aria-live="polite">
            <div className="inspector-left">
              <span className="inspector-kicker mono">Applied Context &middot; {selectedSkill}</span>
              <p className="inspector-note">{info.note}</p>
            </div>
            <div className="inspector-links">
              {matchedProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  className="inspector-chip"
                  onClick={() => onOpenProject(proj.id)}
                >
                  <span>{proj.title.split('–')[0].trim()}</span>
                  <IconArrowRight size={13} />
                </button>
              ))}
              {matchedExp.map((exp) => (
                <button
                  key={exp.id}
                  type="button"
                  className="inspector-chip"
                  onClick={() => {
                    onSelectExperience(exp.id);
                    const el = document.getElementById('experience');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>{exp.org}</span>
                  <IconArrowRight size={13} />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="soft-skills-bar reveal">
          <span className="mono soft-label">Soft Skills</span>
          <ul className="soft-list">
            {SOFT_SKILLS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
