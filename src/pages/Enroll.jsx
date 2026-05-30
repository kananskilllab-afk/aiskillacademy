import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function Enroll() {
  return (
    <main>
      <section className="page-hero" style={{ background: 'var(--paper-dark)', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
        <div className="wrap" style={{ maxWidth: '640px', margin: '0 auto' }}>
          <motion.div {...fadeInUp} className="card">
            <h1 style={{ marginBottom: '16px', fontSize: '2.4rem' }}>Enroll Now</h1>
            <p style={{ color: 'var(--ink-soft)', marginBottom: '32px' }}>
              Fill out your details below to reserve your seat in the next cohort. A counsellor will call you within 24 hours to confirm your plan.
            </p>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', fontSize: '14px' }}>Full Name</label>
                <input type="text" placeholder="Jane Doe" style={{ width: '100%', padding: '12px 16px', border: 'var(--border)', borderRadius: 'var(--r-sm)', background: 'var(--paper)' }} required />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', fontSize: '14px' }}>Email Address</label>
                <input type="email" placeholder="jane@example.com" style={{ width: '100%', padding: '12px 16px', border: 'var(--border)', borderRadius: 'var(--r-sm)', background: 'var(--paper)' }} required />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', fontSize: '14px' }}>Phone Number</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" style={{ width: '100%', padding: '12px 16px', border: 'var(--border)', borderRadius: 'var(--r-sm)', background: 'var(--paper)' }} required />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', fontSize: '14px' }}>Select Plan</label>
                <select style={{ width: '100%', padding: '12px 16px', border: 'var(--border)', borderRadius: 'var(--r-sm)', background: 'var(--paper)' }}>
                  <option value="4-pack">4-Pack (₹18,000)</option>
                  <option value="full">Full Bundle (₹33,000)</option>
                  <option value="single">Single Course (₹6,000)</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '12px' }}>Submit Application</button>
            </form>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
