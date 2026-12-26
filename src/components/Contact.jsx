import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { IconCheck, IconCopy, IconSend } from './Icons';

export default function Contact({ onCopy, onToast }) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleCopy = async (key, value, label) => {
    await onCopy(value, label);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Hi Surya,\n\n${form.message.trim()}\n\nBest,\n${form.name.trim()}\n${form.email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    onToast('Opening your email app…');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-shell reveal">
          <div className="contact-info">
            <p className="section-kicker mono">06 &mdash; Contact</p>
            <h2 className="contact-title">
              Let&rsquo;s build
              <br />
              something <em className="serif-em">meaningful.</em>
            </h2>
            <p className="contact-sub">
              Seeking entry-level opportunities in software development, Python development, AI/ML,
              data analytics, or technical engineering. Reach out directly anytime.
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <div>
                  <span className="contact-label mono">Email</span>
                  <a href={`mailto:${PROFILE.email}`} className="contact-value">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  className={`copy-btn${copiedKey === 'email' ? ' copied' : ''}`}
                  onClick={() => handleCopy('email', PROFILE.email, 'Email')}
                  aria-label="Copy email address"
                >
                  {copiedKey === 'email' ? <IconCheck /> : <IconCopy />}
                  <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-item">
                <div>
                  <span className="contact-label mono">Phone</span>
                  <a href={`tel:${PROFILE.phone}`} className="contact-value">
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className={`copy-btn${copiedKey === 'phone' ? ' copied' : ''}`}
                  onClick={() => handleCopy('phone', PROFILE.phone, 'Phone')}
                  aria-label="Copy phone number"
                >
                  {copiedKey === 'phone' ? <IconCheck /> : <IconCopy />}
                  <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-item">
                <div>
                  <span className="contact-label mono">Location</span>
                  <span className="contact-value">{PROFILE.fullLocation}</span>
                </div>
              </div>

              <div className="contact-item">
                <div>
                  <span className="contact-label mono">Profiles</span>
                  <div className="contact-social-links">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link"
                    >
                      LinkedIn &#8599;
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link"
                    >
                      GitHub &#8599;
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a quick message</h3>
            <p className="form-hint">Opens your default email app with the message pre-filled.</p>

            <label className="field">
              <span>Your name</span>
              <input
                type="text"
                name="name"
                placeholder="Jane Doe"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </label>

            <label className="field">
              <span>Your email</span>
              <input
                type="email"
                name="email"
                placeholder="jane@example.com"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              />
            </label>

            <label className="field">
              <span>Message</span>
              <textarea
                name="message"
                rows={4}
                placeholder="Hi Surya, I'd like to talk about an opportunity..."
                required
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              />
            </label>

            <button type="submit" className="btn btn-light btn-full">
              <span>Compose Email</span>
              <IconSend />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
