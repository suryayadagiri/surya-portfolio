import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { IconAward } from './Icons';

export default function Education() {
  const handleSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="section section-alt" id="education">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="section-kicker mono">05 &mdash; Background</p>
            <h2 className="section-title">Education, Leadership &amp; Certifications</h2>
          </div>
        </div>

        <div className="edu-layout">
          <article className="card edu-card spotlight-card reveal" onPointerMove={handleSpotlight}>
            <div className="edu-meta">
              <span className="pill mono">{EDUCATION.year}</span>
              <span className="mono edu-cgpa">CGPA: {EDUCATION.cgpa}</span>
            </div>
            <h3>{EDUCATION.degree}</h3>
            <p className="org">{EDUCATION.institution}</p>
            <p className="muted-text">{EDUCATION.location}</p>

            <hr className="card-divider" />

            <h4 className="subhead mono">Certifications</h4>
            <ul className="cert-list">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.name}>
                  <span className="cert-info">
                    <IconAward />
                    <span className="cert-name">{cert.name}</span>
                  </span>
                  <span className="cert-issuer mono">{cert.issuer}</span>
                </li>
              ))}
            </ul>
          </article>

          <div className="achievements-col">
            {ACHIEVEMENTS.map((item, idx) => (
              <article
                key={item.id}
                className="card achievement-card spotlight-card reveal"
                style={{ '--delay': `${(idx + 1) * 70}ms` }}
                onPointerMove={handleSpotlight}
              >
                <div className="achievement-head">
                  <span className={`pill mono${item.warm ? ' pill-warm' : ''}`}>{item.badge}</span>
                  {item.year && <span className="mono year-label">{item.year}</span>}
                </div>
                <h3>{item.title}</h3>
                <ul className="bullet-list compact">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
