import { useEffect, useRef, useState } from 'react';
import { HIGHLIGHTS } from '../data/portfolioData';

function CountUpStat({ item, started }) {
  const [value, setValue] = useState(item.display ? item.display : item.decimals ? '0.00' : '00');

  useEffect(() => {
    if (item.display) return;
    if (!started) return;
    const duration = 900;
    const startTime = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = item.target * eased;
      if (item.decimals > 0) {
        setValue(current.toFixed(item.decimals));
      } else {
        const rounded = Math.round(current);
        setValue(item.pad ? String(rounded).padStart(item.pad, '0') : String(rounded));
      }
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [item, started]);

  return (
    <div className="stat-cell">
      <span className="stat-num">
        {value}
        {item.suffix && <small>{item.suffix}</small>}
      </span>
      <span className="stat-label">{item.label}</span>
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setStarted(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section section-alt" id="about">
      <div className="container">
        <div className="editorial-grid reveal" ref={ref}>
          <div className="section-meta">
            <p className="section-kicker mono">01 &mdash; About</p>
            <h2 className="section-title">
              Building thoughtful,
              <br />
              <em className="serif-em">practical</em> software.
            </h2>
          </div>

          <div className="about-body">
            <p className="lead">
              Computer Science graduate specializing in Artificial Intelligence and Machine Learning
              with hands-on experience in Python, SQL, data analytics, machine learning, computer
              vision, and application development.
            </p>
            <p className="body-muted">
              Completed internships in Google Cloud Data Analytics and Web Development, and
              developed academic projects spanning privacy-preserving facial recognition, vehicle
              speed and OCR-based number plate detection, and multi-modal AI. Bringing strong
              problem-solving, analytical thinking, teamwork, and technical troubleshooting skills
              to an entry-level role in software development, Python development, AI/ML, data
              analytics, or technical engineering.
            </p>

            <div className="stat-band" aria-label="Key highlights">
              {HIGHLIGHTS.map((item) => (
                <CountUpStat key={item.label} item={item} started={started} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
