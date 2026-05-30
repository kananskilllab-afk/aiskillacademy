import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: '20px' }}>
              <span className="brand-mark">AI</span>
              <span className="brand-text">AI Skill Academy<span className="sub">By Kanan.co</span></span>
            </div>
            <p style={{ fontSize: '14px', opacity: 0.85, maxWidth: '320px', lineHeight: 1.6 }}>
              The AI skill stack for the next decade. Five courses, twenty days, industry-recognized certification.
            </p>
          </div>
          <div>
            <h5>Courses</h5>
            <ul>
              <li><Link to="/course-detail?c=chatgpt">ChatGPT</Link></li>
              <li><Link to="/course-detail?c=notebooklm">NotebookLM</Link></li>
              <li><Link to="/course-detail?c=job-search">Job Search</Link></li>
              <li><Link to="/course-detail?c=prompt-eng">Prompt Engineering</Link></li>
              <li><Link to="/course-detail?c=no-code">No-Code AI</Link></li>
            </ul>
          </div>
          <div>
            <h5>Academy</h5>
            <ul>
              <li><Link to="/why">Why</Link></li>
              <li><Link to="/team">Team</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/enroll">Enroll</Link></li>
            </ul>
          </div>
          <div>
            <h5>Connect</h5>
            <ul>
              <li><a href="mailto:admissions@kanan.co">admissions@kanan.co</a></li>
              <li><a href="tel:+917355573555">+91 73555 73555</a></li>
              <li><a href="https://wa.me/917355573555">WhatsApp</a></li>
              <li><a href="https://kanan.co">Kanan.co</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© {currentYear} AI Skill Academy · A Kanan.co venture</div>
          <div>Made in India · Built for the world</div>
        </div>
      </div>
      
      {/* WhatsApp Floating CTA */}
      <a className="wa-float" href="https://wa.me/917355573555" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-1 1.1-.2.2-.3.2-.6.1-1.7-.9-3-1.6-4.3-3.5-.3-.6.3-.6.9-1.9.1-.2.1-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.7.4-1 1.1-1.1 2.5-1.1 2.8.1 3.2 2.4 6.1 5.7 7.6 3.2 1.4 3.7 1.1 4.4 1 .9-.1 2-.8 2.3-1.7.3-.8.3-1.6.2-1.7-.1-.2-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.4 5l-1.4 5 5.1-1.3c1.4.7 3 1.1 4.6 1.1 5.5 0 10-4.5 10-10S17.5 2 12 2zm6.6 14c-.3.7-1.5 1.4-2.1 1.5-.6.1-1.3.1-2.1-.1l-1.8-.5c-1.6-.4-3.4-1.8-4.9-4-1.5-2.2-1.4-3.5-1.3-3.9.1-.7.7-1.3 1.1-1.4.4-.1.8-.1 1.1-.1.4 0 .5 0 .7.5l.8 2c.1.2 0 .3 0 .5-.1.2-.3.5-.5.7-.2.2-.4.4-.2.7.2.4.9 1.5 2 2.4 1.3 1.1 2.5 1.5 2.8 1.6.3.1.5.1.7-.1.2-.2.7-.8 1-1.1.2-.2.4-.2.7-.1.3.1 1.9.9 2.2 1.1.3.2.5.2.6.4.1.2.1.7-.2 1.4z"/>
        </svg>
      </a>
    </footer>
  );
}
