import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-50px" },
  transition: { staggerChildren: 0.1 }
};

const faqs = [
  {
    q: "Do I need any prior technical knowledge?",
    a: "No. All five courses are designed to be accessible regardless of your educational background or technical experience. If you can use a smartphone and browser, you are ready."
  },
  {
    q: "Is the certification recognised?",
    a: "The certification is issued by AISkillAcademy.ai upon successful completion of the program, including capstone submission. It is a skill-based credential that demonstrates practical proficiency with industry AI tools."
  },
  {
    q: "Can I take individual courses or do I need the full program?",
    a: "You can enquire about individual courses depending on your requirements. However, the full 5-course program is recommended for maximum impact and is required for the overall certification."
  },
  {
    q: "What are the batch options?",
    a: "We offer Weekend Batches (Sundays), Fast Track Batches (Monday to Saturday), and an Online Portal option. Contact us for the next available start dates."
  },
  {
    q: "What is the fee for the program?",
    a: "Fees vary by batch type. Call us on +91 73555 73555 or email admissions@kanan.co and we will give you the full breakdown."
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="faq-list">
      {faqs.map((faq, i) => (
        <div key={i} className="faq-item" style={{ borderBottom: '1px solid var(--line)', padding: '24px 0' }}>
          <button
            className="faq-q"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', textAlign: 'left', fontWeight: '600', cursor: 'pointer', fontSize: 'clamp(1rem, 2vw, 1.15rem)', color: 'var(--ink)' }}
          >
            {faq.q}
            <span style={{ fontSize: '1.5rem', color: 'var(--accent)', transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 0.3s ease', flexShrink: 0, marginLeft: '16px' }}>+</span>
          </button>
          <AnimatePresence>
            {openIndex === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ paddingTop: '16px', color: 'var(--ink-soft)', fontSize: '1rem', lineHeight: '1.65' }}>
                  {faq.a}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', course: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <span>Contact</span>
          </div>
          <motion.div {...fadeInUp} style={{ marginTop: '32px' }}>
            <div className="section-eyebrow">Get in Touch</div>
            <h1>Let's Talk.</h1>
            <p style={{ maxWidth: '580px' }}>
              Whether you have questions about a specific course, batch timings, fees, or just want to understand which program is right for you — we are here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FORM + CONTACT INFO */}
      <section>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 64px)', alignItems: 'start' }} className="featured-split">

            {/* Lead Form */}
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow" style={{ marginBottom: '24px' }}>Send Us a Message</div>
              {submitted ? (
                <div style={{ padding: '40px', background: 'var(--cream)', border: 'var(--border)', textAlign: 'center' }}>
                  <div style={{ fontSize: '32px', marginBottom: '16px' }}>✓</div>
                  <h3 style={{ marginBottom: '8px' }}>We'll be in touch!</h3>
                  <p style={{ color: 'var(--ink-soft)' }}>Our admissions team will get back to you within the same day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '6px' }}>Full Name *</label>
                      <input
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        style={{ width: '100%', padding: '12px 16px', border: 'var(--border)', background: 'var(--white)', fontFamily: 'var(--font-body)', fontSize: '14px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '6px' }}>Phone / WhatsApp *</label>
                      <input
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        style={{ width: '100%', padding: '12px 16px', border: 'var(--border)', background: 'var(--white)', fontFamily: 'var(--font-body)', fontSize: '14px', boxSizing: 'border-box' }}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '6px' }}>Email Address *</label>
                    <input
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      style={{ width: '100%', padding: '12px 16px', border: 'var(--border)', background: 'var(--white)', fontFamily: 'var(--font-body)', fontSize: '14px', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '6px' }}>Course of Interest</label>
                    <select
                      name="course"
                      value={form.course}
                      onChange={handleChange}
                      style={{ width: '100%', padding: '12px 16px', border: 'var(--border)', background: 'var(--white)', fontFamily: 'var(--font-body)', fontSize: '14px', boxSizing: 'border-box', appearance: 'none' }}
                    >
                      <option value="">Select a course (optional)</option>
                      <option value="chatgpt">ChatGPT for Professionals</option>
                      <option value="notebooklm">NotebookLM for Students</option>
                      <option value="job-search">AI for Job Search</option>
                      <option value="prompt-eng">Prompt Engineering</option>
                      <option value="no-code">No-Code Development</option>
                      <option value="full-bundle">Full Bundle (All 5 Courses)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '6px' }}>Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows="4"
                      placeholder="Tell us what you're looking for..."
                      style={{ width: '100%', padding: '12px 16px', border: 'var(--border)', background: 'var(--white)', fontFamily: 'var(--font-body)', fontSize: '14px', resize: 'vertical', boxSizing: 'border-box' }}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                    Enquire Now →
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact Details */}
            <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              <motion.div {...fadeInUp} style={{ marginBottom: '32px' }}>
                <div className="section-eyebrow" style={{ marginBottom: '24px' }}>Reach Us Directly</div>
              </motion.div>

              <motion.div variants={fadeInUp} style={{ padding: '24px', background: 'var(--white)', border: 'var(--border)', marginBottom: '2px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '8px' }}>Phone / WhatsApp</div>
                <a href="tel:+917355573555" style={{ fontSize: '20px', fontWeight: '700', color: 'var(--ink)', display: 'block' }}>+91 73555 73555</a>
              </motion.div>

              <motion.div variants={fadeInUp} style={{ padding: '24px', background: 'var(--white)', border: 'var(--border)', marginBottom: '2px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '8px' }}>Email</div>
                <a href="mailto:admissions@kanan.co" style={{ fontSize: '18px', fontWeight: '700', color: 'var(--ink)', display: 'block' }}>admissions@kanan.co</a>
              </motion.div>

              <motion.div variants={fadeInUp} style={{ padding: '24px', background: 'var(--white)', border: 'var(--border)', marginBottom: '2px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '8px' }}>Visit Us</div>
                <address style={{ fontStyle: 'normal', fontWeight: '600', lineHeight: '1.6', color: 'var(--ink)' }}>
                  Kanan House, 2nd Floor, D–Wing<br />
                  Trident Complex, Opp. Adani Gas Station<br />
                  Race Course Rd, Vadiwadi<br />
                  Vadodara, Gujarat – 390007
                </address>
              </motion.div>

              <motion.div variants={fadeInUp} style={{ padding: '24px', background: 'var(--cream)', border: 'var(--border)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '8px' }}>Office Hours</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                    <span style={{ fontWeight: '600' }}>Monday to Saturday</span>
                    <span style={{ color: 'var(--ink-soft)' }}>9:00 AM – 7:00 PM</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                    <span style={{ fontWeight: '600' }}>Sunday (Batch Days)</span>
                    <span style={{ color: 'var(--ink-soft)' }}>10:00 AM – 4:00 PM</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
          <style>{`@media (max-width: 880px) { .featured-split { grid-template-columns: 1fr !important; } }`}</style>
        </div>
      </section>

      {/* MAP */}
      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)', padding: '0' }}>
        <div style={{ width: '100%', height: '360px', background: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ textAlign: 'center', color: 'var(--paper)', zIndex: 1 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(247,243,233,0.5)', marginBottom: '12px' }}>Map</div>
            <div style={{ fontWeight: '700', fontSize: '18px', marginBottom: '8px' }}>Kanan House, Race Course Road</div>
            <div style={{ color: 'rgba(247,243,233,0.7)', fontSize: '14px', marginBottom: '20px' }}>Vadodara, Gujarat – 390007</div>
            <a
              href="https://maps.google.com/?q=Kanan+House+Race+Course+Road+Vadodara"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div className="wrap" style={{ maxWidth: '800px' }}>
          <motion.div className="sec-head center" {...fadeInUp}>
            <div className="section-eyebrow">Frequently Asked Questions</div>
            <h2>Quick Answers.</h2>
          </motion.div>
          <motion.div {...fadeInUp}>
            <FAQ />
          </motion.div>
        </div>
      </section>

      {/* STILL HAVE QUESTIONS */}
      <section className="cta-band">
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <h2>Still Have Questions?</h2>
          <p>Our admissions team is available six days a week. Call, WhatsApp, or send us an email — we will get back to you the same day.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
            <a className="btn btn-dark btn-lg" href="tel:+917355573555">Call or WhatsApp: +91 73555 73555</a>
            <a className="btn btn-lg" href="mailto:admissions@kanan.co" style={{ background: 'var(--white)' }}>admissions@kanan.co</a>
          </div>
          <p style={{ marginTop: '8px', fontSize: '14px', opacity: 0.85 }}>
            Or <Link to="/enroll" style={{ color: 'inherit', textDecoration: 'underline' }}>enroll directly →</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
