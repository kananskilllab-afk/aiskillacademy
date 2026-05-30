import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function Team() {
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb"><Link to="/">Home</Link><span className="sep">/</span><span>Meet the Team</span></div>
          <span className="eyebrow" style={{ marginTop: '24px' }}>The faculty</span>
          <motion.div {...fadeInUp}>
            <h1>Practitioners, not pundits.</h1>
            <p>Eight facilitators who've built and shipped AI products at startups, agencies and Fortune-500s. They teach what they actually do, every week. No actors, no hype, no recycled keynote slides.</p>
          </motion.div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <motion.div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }} initial="initial" whileInView="whileInView" viewport={{ once: true }} transition={{ staggerChildren: 0.1 }}>
            
            <motion.a className="team-card" href="#mrinal" id="mrinal" variants={fadeInUp}>
              <div className="team-photo" style={{ background: '#efd9d4' }}>
                <div className="initials">MJ</div>
                <span className="role-tag">PM</span>
              </div>
              <div className="team-info">
                <h4>Mrinal Joshi</h4>
                <div className="title" style={{ marginBottom: '10px' }}>Program Director</div>
                <p style={{ fontSize: '13px', color: 'var(--ink-soft)', lineHeight: 1.5 }}>Ex-Razorpay, ex-CRED. 9 years in product. Designs the curriculum and runs the capstone reviews.</p>
              </div>
            </motion.a>

            <motion.a className="team-card" href="#kirtan" id="kirtan" variants={fadeInUp}>
              <div className="team-photo" style={{ background: '#cfddc8' }}>
                <div className="initials">KP</div>
                <span className="role-tag">Lead</span>
              </div>
              <div className="team-info">
                <h4>Kirtan Patel</h4>
                <div className="title" style={{ marginBottom: '10px' }}>Lead Facilitator</div>
                <p style={{ fontSize: '13px', color: 'var(--ink-soft)', lineHeight: 1.5 }}>Built and shipped 4 LLM products. Teaches the agentic patterns and evaluation modules.</p>
              </div>
            </motion.a>

            <motion.a className="team-card" href="#ananya" id="ananya" variants={fadeInUp}>
              <div className="team-photo" style={{ background: '#cfdbe1' }}>
                <div className="initials">AR</div>
                <span className="role-tag">Prompt</span>
              </div>
              <div className="team-info">
                <h4>Ananya Rao</h4>
                <div className="title" style={{ marginBottom: '10px' }}>Prompt Engineering</div>
                <p style={{ fontSize: '13px', color: 'var(--ink-soft)', lineHeight: 1.5 }}>Prompt engineer at a US AI lab. Writes the prompt anatomy and chain-of-thought playbooks.</p>
              </div>
            </motion.a>

            <motion.a className="team-card" href="#vihaan" id="vihaan" variants={fadeInUp}>
              <div className="team-photo" style={{ background: '#fdfaf2' }}>
                <div className="initials">VS</div>
                <span className="role-tag">No-Code</span>
              </div>
              <div className="team-info">
                <h4>Vihaan Shah</h4>
                <div className="title" style={{ marginBottom: '10px' }}>No-Code & Tools</div>
                <p style={{ fontSize: '13px', color: 'var(--ink-soft)', lineHeight: 1.5 }}>Has shipped 30+ no-code products. Teaches the Glide / Bubble / Lovable / Make stack.</p>
              </div>
            </motion.a>

            <motion.a className="team-card" href="#priya" id="priya" variants={fadeInUp}>
              <div className="team-photo" style={{ background: '#efd9d4' }}>
                <div className="initials">PN</div>
                <span className="role-tag">Career</span>
              </div>
              <div className="team-info">
                <h4>Priya Nair</h4>
                <div className="title" style={{ marginBottom: '10px' }}>Career Coach</div>
                <p style={{ fontSize: '13px', color: 'var(--ink-soft)', lineHeight: 1.5 }}>15 years recruiting at McKinsey, Flipkart, Atlassian. Runs the AI-powered job search course.</p>
              </div>
            </motion.a>

            <motion.a className="team-card" href="#rohan" id="rohan" variants={fadeInUp}>
              <div className="team-photo" style={{ background: '#dcd6e3' }}>
                <div className="initials">RK</div>
                <span className="role-tag">Research</span>
              </div>
              <div className="team-info">
                <h4>Rohan Kapoor</h4>
                <div className="title" style={{ marginBottom: '10px' }}>Research & NotebookLM</div>
                <p style={{ fontSize: '13px', color: 'var(--ink-soft)', lineHeight: 1.5 }}>PhD in computational linguistics. Teaches synthesis, citation, and hallucination-safe research.</p>
              </div>
            </motion.a>

            <motion.a className="team-card" href="#aisha" id="aisha" variants={fadeInUp}>
              <div className="team-photo" style={{ background: '#cfddc8' }}>
                <div className="initials">AM</div>
                <span className="role-tag">ChatGPT</span>
              </div>
              <div className="team-info">
                <h4>Aisha Mehta</h4>
                <div className="title" style={{ marginBottom: '10px' }}>ChatGPT & Tools</div>
                <p style={{ fontSize: '13px', color: 'var(--ink-soft)', lineHeight: 1.5 }}>Productivity writer, ChatGPT power user since GPT-3. Runs the everyday-work course.</p>
              </div>
            </motion.a>

            <motion.a className="team-card" href="#sandeep" id="sandeep" variants={fadeInUp}>
              <div className="team-photo" style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
                <div className="initials" style={{ color: 'var(--paper)' }}>SO</div>
                <span className="role-tag">Founder</span>
              </div>
              <div className="team-info">
                <h4>Sandeep Ojha</h4>
                <div className="title" style={{ marginBottom: '10px' }}>VP · Kanan.co</div>
                <p style={{ fontSize: '13px', color: 'var(--ink-soft)', lineHeight: 1.5 }}>Building the AI Skill Academy as part of Kanan.co's mission to upskill the next generation of professionals.</p>
              </div>
            </motion.a>

          </motion.div>
        </div>
      </section>

      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 64px)', alignItems: 'start' }} className="why-faculty">
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow">Faculty Standard</div>
              <h2 style={{ margin: '16px 0' }}>Three rules for every facilitator.</h2>
              <p style={{ color: 'var(--ink-soft)' }}>We don't hire keynote speakers. We hire people who've shipped things and can teach. Every facilitator passes this bar:</p>
            </motion.div>
            <motion.div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} initial="initial" whileInView="whileInView" viewport={{ once: true }} transition={{ staggerChildren: 0.1 }}>
              <motion.div style={{ display: 'flex', gap: '18px', padding: '24px', background: 'var(--white)', border: 'var(--border)', boxShadow: 'var(--shadow-sm)' }} variants={fadeInUp}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '48px', fontWeight: 700, color: 'var(--accent)', lineHeight: 1 }}>01</div>
                <div><h4 style={{ marginBottom: '4px' }}>Active practitioner</h4><p style={{ fontSize: '14px', color: 'var(--ink-soft)' }}>Currently ships AI work — not "ex-something from five years ago".</p></div>
              </motion.div>
              <motion.div style={{ display: 'flex', gap: '18px', padding: '24px', background: 'var(--white)', border: 'var(--border)', boxShadow: 'var(--shadow-sm)' }} variants={fadeInUp}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '48px', fontWeight: 700, color: 'var(--accent)', lineHeight: 1 }}>02</div>
                <div><h4 style={{ marginBottom: '4px' }}>Specific, not generic</h4><p style={{ fontSize: '14px', color: 'var(--ink-soft)' }}>Teaches one thing brilliantly, not five things vaguely.</p></div>
              </motion.div>
              <motion.div style={{ display: 'flex', gap: '18px', padding: '24px', background: 'var(--white)', border: 'var(--border)', boxShadow: 'var(--shadow-sm)' }} variants={fadeInUp}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '48px', fontWeight: 700, color: 'var(--accent)', lineHeight: 1 }}>03</div>
                <div><h4 style={{ marginBottom: '4px' }}>In the trenches</h4><p style={{ fontSize: '14px', color: 'var(--ink-soft)' }}>Replies to Discord questions within 24 hours — not just during sessions.</p></div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 880px) { .why-faculty { gridTemplateColumns: 1fr !important; } }
      `}</style>

      <section className="cta-band">
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <h2>Learn directly from the people who do this for a living.</h2>
          <p>Cohort 04 begins Mon, Jul 6 · 12 seats remaining</p>
          <Link className="btn btn-dark btn-lg" to="/enroll">🚀 Enroll Now</Link>
        </div>
      </section>
    </main>
  );
}
