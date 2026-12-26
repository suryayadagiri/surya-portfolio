import { EXPERIENCE } from '../data/portfolioData';

export default function Experience({ activeId, onSelect }) {
  const active = EXPERIENCE.find((e) => e.id === activeId) || EXPERIENCE[0];

  return (
    <section className="section section-alt" id="experience">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="section-kicker mono">03 &mdash; Experience</p>
            <h2 className="section-title">Internships</h2>
          </div>
          <p className="section-sub">
            Switch between internships to explore cloud data analytics workflows and web development
            foundations.
          </p>
        </div>

        <div className="exp-switcher reveal">
          <div className="exp-tabs" role="tablist" aria-label="Internship timeline">
            {EXPERIENCE.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active.id === item.id}
                className={`exp-tab-btn${active.id === item.id ? ' active' : ''}`}
                onClick={() => onSelect(item.id)}
              >
                <span className="pill mono">{item.track}</span>
                <p className="exp-tab-org">{item.org}</p>
                <p className="exp-tab-role">{item.role}</p>
              </button>
            ))}
          </div>

          <article className="card exp-detail-card" key={active.id} role="tabpanel">
            <div className="exp-detail-head">
              <div>
                <h3>{active.role}</h3>
                <p className="org">{active.org}</p>
              </div>
              <span className="pill mono">{active.badge}</span>
            </div>
            <p className="exp-summary">{active.summary}</p>
            <ul className="bullet-list">
              {active.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="exp-tags">
              <ul className="tag-list compact">
                {active.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
