import { useState } from 'react';
import { FOCUS_STRIP, PROFILE, ROLE_LENSES } from '../data/portfolioData';
import { IconArrowRight, IconGitHub, IconLinkedIn, IconMail, IconPhone } from './Icons';

export default function Hero({ onCopy }) {
  const [roleId, setRoleId] = useState(ROLE_LENSES[0].id);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const activeRole = ROLE_LENSES.find((r) => r.id === roleId) || ROLE_LENSES[0];

  const handlePortraitMove = (e) => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 10,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  return (
    <section className="hero">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-grid-pattern" />
        <div className="hero-glow" />
        <div className="hero-glow hero-glow-warm" />
      </div>

      <div className="container hero-inner">
        <div className="hero-content">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
            <span className="eyebrow-sep" aria-hidden="true">
              &middot;
            </span>
            <span className="mono">{PROFILE.location}</span>
          </p>

          <h1 className="hero-title">
            {PROFILE.firstName}
            <span className="title-line">
              <span className="title-accent">{PROFILE.lastName}</span>
            </span>
          </h1>

          {/* Interactive Role Lens Switcher */}
          <div className="role-tabs" role="tablist" aria-label="Explore focus areas">
            {ROLE_LENSES.map((lens) => (
              <button
                key={lens.id}
                type="button"
                role="tab"
                aria-selected={roleId === lens.id}
                className={`role-tab${roleId === lens.id ? ' active' : ''}`}
                onClick={() => setRoleId(lens.id)}
              >
                {lens.label}
              </button>
            ))}
          </div>

          <div className="role-card" key={activeRole.id} role="tabpanel">
            <p className="role-headline">{activeRole.headline}</p>
            <p className="role-summary">{activeRole.summary}</p>
            <div className="role-tags">
              {activeRole.focusTags.map((tag) => (
                <span key={tag} className="role-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <IconArrowRight size={16} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>

          <div className="social-row" aria-label="Direct links">
            <a href={`mailto:${PROFILE.email}`} className="social-chip">
              <IconMail />
              <span>Email</span>
            </a>
            <button
              type="button"
              className="social-chip"
              onClick={() => onCopy(PROFILE.phone, 'Phone number')}
              title="Click to copy phone number"
            >
              <IconPhone />
              <span>{PROFILE.phone}</span>
            </button>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
            >
              <IconLinkedIn />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
            >
              <IconGitHub />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-stage">
            <div className="portrait-offset" aria-hidden="true" />
            <figure
              className="portrait-frame"
              onPointerMove={handlePortraitMove}
              onPointerLeave={resetTilt}
              style={{
                transform: tilt.active
                  ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`
                  : 'rotateX(0deg) rotateY(0deg)',
              }}
            >
              <div className="portrait-img-wrap">
                <img
                  src="./assets/profile.jpg"
                  alt={`Portrait of ${PROFILE.firstName} ${PROFILE.lastName}`}
                  width="1003"
                  height="1254"
                  loading="eager"
                />
                <div
                  className="portrait-glare"
                  style={{
                    opacity: tilt.active ? 1 : 0,
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.18), transparent 55%)`,
                  }}
                  aria-hidden="true"
                />
                <span className="portrait-badge mono">
                  <span className="badge-dot" aria-hidden="true" />
                  {PROFILE.graduationYear}
                </span>
              </div>
              <figcaption className="portrait-caption">
                <span className="caption-role">{PROFILE.degreeShort}</span>
                <span className="mono caption-score">{PROFILE.cgpa} CGPA</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className="focus-strip">
        <div className="container focus-inner mono">
          {FOCUS_STRIP.map((item, idx) => (
            <span key={item} style={{ display: 'inline-flex', alignItems: 'center', gap: 18 }}>
              <span>{item}</span>
              {idx < FOCUS_STRIP.length - 1 && (
                <span className="focus-sep" aria-hidden="true">
                  /
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
