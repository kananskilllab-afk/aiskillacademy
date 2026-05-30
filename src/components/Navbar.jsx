import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <Link className="brand" to="/">
            <span className="brand-mark">AI</span>
            <span className="brand-text">AI Skill Academy<span className="sub">By Kanan.co</span></span>
          </Link>
          <nav className="nav-links" aria-label="Primary">
            <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About Us</Link>
            <Link to="/why" className={location.pathname === '/why' ? 'active' : ''}>Why</Link>
            <Link to="/courses" className={location.pathname === '/courses' ? 'active' : ''}>Courses</Link>
            <Link to="/team" className={location.pathname === '/team' ? 'active' : ''}>Team</Link>
            <Link to="/pricing" className={location.pathname === '/pricing' ? 'active' : ''}>Pricing</Link>
          </nav>
          <Link className="nav-cta" to="/enroll">Enroll Now →</Link>
          <button className="menu-toggle" aria-label="Open menu" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-menu open"
          >
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/why">Why AISkillAcademy</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/team">Meet the Team</Link></li>
              <li><Link to="/pricing">Pricing &amp; Schedule</Link></li>
              <li><Link className="cta" to="/enroll">Enroll Now</Link></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
