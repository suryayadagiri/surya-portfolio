import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          &copy; {year} {PROFILE.firstName} {PROFILE.lastName} &mdash; Built with React.js &amp;
          Vite.
        </p>
        <a href="#top" className="back-to-top mono">
          Back to top &uarr;
        </a>
      </div>
    </footer>
  );
}
