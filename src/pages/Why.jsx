import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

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

export default function Why() {
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <span>Why This Course</span>
          </div>
          <span className="eyebrow" style={{ marginTop: '24px' }}>The case for AI literacy</span>
          <motion.div {...fadeInUp}>
            <h1>Why AISkillAcademy?</h1>
            <p>There is no shortage of AI courses online. What is rare is a program that is structured around what you actually need to do, not just what AI can theoretically do.</p>
          </motion.div>
        </div>
      </section>

      <section className="stats-strip" style={{ padding: '0' }}>
        <div className="stats-row">
          <div className="stat"><div className="stat-num">95<span style={{ fontSize: '0.5em' }}>%</span></div><div className="stat-label">of recruiters prefer AI-skilled candidates</div></div>
          <div className="stat"><div className="stat-num">10<span style={{ fontSize: '0.5em' }}>×</span></div><div className="stat-label">faster output with AI workflows</div></div>
          <div className="stat"><div className="stat-num">70<span style={{ fontSize: '0.5em' }}>%</span></div><div className="stat-label">jobs reshaped by AI by 2030</div></div>
          <div className="stat"><div className="stat-num">#1</div><div className="stat-label">most in-demand skill on LinkedIn</div></div>
          <div className="stat"><div className="stat-num">0</div><div className="stat-label">prerequisites — anyone can start</div></div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">01 · How We Teach</div>
            <h2>The principles behind every course we run.</h2>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '22px' }}
          >
            <motion.div className="card" variants={fadeInUp}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 700, lineHeight: 1, color: 'var(--accent)', marginBottom: '16px' }}>01</div>
              <h3 style={{ marginBottom: '12px' }}>Needs-First Curriculum</h3>
              <p style={{ color: 'var(--ink-soft)' }}>Every topic, tool, and technique in our curriculum was chosen because it solves a problem that students, professionals, and job seekers face at work.</p>
            </motion.div>
            <motion.div className="card" variants={fadeInUp}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 700, lineHeight: 1, color: 'var(--blue)', marginBottom: '16px' }}>02</div>
              <h3 style={{ marginBottom: '12px' }}>Hands-On Learning</h3>
              <p style={{ color: 'var(--ink-soft)' }}>Every session includes live demos, guided exercises, and tool walkthroughs. You work with the actual AI tools — ChatGPT, NotebookLM, GitHub.</p>
            </motion.div>
            <motion.div className="card" variants={fadeInUp}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 700, lineHeight: 1, color: 'var(--green)', marginBottom: '16px' }}>03</div>
              <h3 style={{ marginBottom: '12px' }}>Capstone in Every Course</h3>
              <p style={{ color: 'var(--ink-soft)' }}>Each of our 5 courses ends with a capstone project you build yourself. By the end, you have a portfolio to showcase straight away.</p>
            </motion.div>
            <motion.div className="card" variants={fadeInUp}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 700, lineHeight: 1, color: 'var(--accent)', marginBottom: '16px' }}>04</div>
              <h3 style={{ marginBottom: '12px' }}>Continuously Updated Content</h3>
              <p style={{ color: 'var(--ink-soft)' }}>AI tools evolve fast. Our curriculum is reviewed and updated regularly to ensure what you learn today is relevant to what employers expect now.</p>
            </motion.div>
            <motion.div className="card" variants={fadeInUp} style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 700, lineHeight: 1, color: 'var(--accent)', marginBottom: '16px' }}>05</div>
              <h3 style={{ marginBottom: '12px' }}>Support Beyond the Classroom</h3>
              <p style={{ color: 'rgba(247,243,233,0.82)' }}>Our team is available after class for follow-up questions, capstone guidance, and practical advice on applying your skills at work.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">02 · The Argument</div>
            <h2>Three reasons to start now, not later.</h2>
          </motion.div>
          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            <motion.div className="card" variants={fadeInUp} style={{ background: 'var(--cream)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '64px', fontWeight: '700', lineHeight: '1', color: 'var(--accent)', marginBottom: '20px' }}>01</div>
              <h3 style={{ marginBottom: '12px' }}>The compounding gap</h3>
              <p style={{ color: 'var(--ink-soft)' }}>Every week you don't use AI, the people who do are getting faster, sharper, and more valuable. After a year, the gap is no longer trainable — it's lived.</p>
            </motion.div>
            <motion.div className="card" variants={fadeInUp} style={{ background: 'var(--white)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '64px', fontWeight: '700', lineHeight: '1', color: 'var(--blue)', marginBottom: '20px' }}>02</div>
              <h3 style={{ marginBottom: '12px' }}>It signals seriousness</h3>
              <p style={{ color: 'var(--ink-soft)' }}>When an interviewer asks how you use AI, the wrong answer isn't "I don't." It's "I use ChatGPT sometimes." Specificity is the signal — and that's what we teach.</p>
            </motion.div>
            <motion.div className="card" variants={fadeInUp} style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '64px', fontWeight: '700', lineHeight: '1', color: 'var(--accent)', marginBottom: '20px' }}>03</div>
              <h3 style={{ marginBottom: '12px' }}>It's still early</h3>
              <p style={{ color: 'rgba(247,243,233,0.85)' }}>The gap between "I've heard of GPT" and "I've shipped with GPT" is bigger than ever. In two years it'll be table stakes. Right now, it's a competitive edge.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">03 · Who Benefits</div>
            <h2>15 personas. One curriculum.</h2>
            <p>We've designed for the messy, real-world ways people actually approach AI — not the clean buckets a marketing deck would draw.</p>
          </motion.div>
          <motion.div className="persona-grid" variants={staggerContainer} initial="initial" whileInView="whileInView">
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><path d="M22 10 12 4 2 10l10 6 10-6Z"/><path d="M6 12v5l6 3 6-3v-5"/></svg></div><div className="persona-text">UG / PG<br/>Students</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></svg></div><div className="persona-text">Active<br/>Job Seekers</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V3h8v4"/></svg></div><div className="persona-text">Working<br/>Professionals</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M17 11h4M19 9v4"/></svg></div><div className="persona-text">Career<br/>Switchers</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></div><div className="persona-text">Solo<br/>Freelancers</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><path d="M3 3h18v18H3z"/><path d="M3 9h18M9 21V9"/></svg></div><div className="persona-text">Content<br/>Creators</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><path d="M12 2v20M2 12h20"/></svg></div><div className="persona-text">Founders &<br/>Operators</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><rect x="4" y="4" width="16" height="16"/><path d="M4 9h16M9 4v16"/></svg></div><div className="persona-text">Designers &<br/>Marketers</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><path d="M16 4h2a2 2 0 0 1 2 2v14l-4-2-4 2-4-2-4 2V6a2 2 0 0 1 2-2h2"/><rect x="9" y="2" width="6" height="4" rx="1"/></svg></div><div className="persona-text">Researchers &<br/>Academics</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg></div><div className="persona-text">Writers &<br/>Editors</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><circle cx="12" cy="7" r="4"/></svg></div><div className="persona-text">Teachers &<br/>Educators</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><path d="M20 7h-9M14 17H5M17 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM7 17a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg></div><div className="persona-text">Product<br/>Managers</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg></div><div className="persona-text">Analysts &<br/>Consultants</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><path d="M12 2 2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5"/></svg></div><div className="persona-text">Engineers &<br/>Developers</div></motion.div>
            <motion.div className="persona" variants={fadeInUp}><div className="persona-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#1f2a24" strokeWidth="2"><path d="M3 8a5 5 0 1 1 10 0v5l3 3H3z"/><path d="M13 18a4 4 0 0 1-8 0"/></svg></div><div className="persona-text">Anyone curious<br/>about AI</div></motion.div>
          </motion.div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">04 · What Makes Us Different</div>
            <h2>We teach tools, not concepts.</h2>
          </motion.div>
          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" className="data-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <motion.div className="card" variants={fadeInUp}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, lineHeight: 1, color: 'var(--accent)', marginBottom: '16px' }}>Tools,<br/>not theory</div>
              <h3 style={{ marginBottom: '12px' }}>We teach tools, not concepts</h3>
              <p style={{ color: 'var(--ink-soft)', fontSize: '15px' }}>Every session is built around working with the actual tools: ChatGPT, NotebookLM, Jobscan, GitHub, Vercel. No death by PowerPoint. No abstract frameworks you cannot apply on Monday morning.</p>
            </motion.div>
            <motion.div className="card" variants={fadeInUp} style={{ background: 'var(--cream)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, lineHeight: 1, color: 'var(--blue)', marginBottom: '16px' }}>Real<br/>deliverables</div>
              <h3 style={{ marginBottom: '12px' }}>You leave with actual deliverables</h3>
              <p style={{ color: 'var(--ink-soft)', fontSize: '15px' }}>Every course ends with a capstone project: a resume, a deployed app, a prompt library, a research workspace. Not a certificate alone — a portfolio of work you can show immediately.</p>
            </motion.div>
            <motion.div className="card" variants={fadeInUp} style={{ background: 'var(--cream)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, lineHeight: 1, color: 'var(--green)', marginBottom: '16px' }}>Zero<br/>prerequisites</div>
              <h3 style={{ marginBottom: '12px' }}>No tech background needed</h3>
              <p style={{ color: 'var(--ink-soft)', fontSize: '15px' }}>All 5 courses are designed for people who have never written a line of code. If you can use a browser, you are ready. Our curriculum lowers the barrier and raises the ceiling.</p>
            </motion.div>
            <motion.div className="card" variants={fadeInUp} style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, lineHeight: 1, color: 'var(--accent)', marginBottom: '16px' }}>Small<br/>batches</div>
              <h3 style={{ marginBottom: '12px' }}>Small batches. Individual attention.</h3>
              <p style={{ color: 'rgba(247,243,233,0.82)', fontSize: '15px' }}>We cap every batch so that facilitators can work with each student individually during exercises and capstone sessions. You are not a number in a 500-person Zoom call.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="cert-section">
        <div className="wrap">
          <div className="cert-grid">
            <motion.div {...fadeInUp} className="cert-visual">
              <div style={{ textAlign: 'center', padding: '24px 16px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '8px' }}>— Certificate —</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '24px' }}>AI Skill Academy · Cohort 04</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: '700', marginBottom: '12px' }}>Awarded to</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '700', color: 'var(--accent)', marginBottom: '24px', lineHeight: '1' }}>Aanya Sharma</div>
                <div style={{ fontSize: '14px', maxWidth: '340px', margin: '0 auto 24px', color: 'var(--ink-soft)', lineHeight: '1.5' }}>For successful completion with distinction.</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '24px', paddingTop: '20px', borderTop: '2px dashed var(--ink)', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  <div><div style={{ fontWeight: '700' }}>Sandeep Ojha</div><div style={{ color: 'var(--muted)' }}>Founder</div></div>
                  <div><div style={{ width: '60px', height: '60px', border: '2px solid var(--ink)', borderRadius: '50%', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontWeight: '700', transform: 'rotate(-8deg)', color: 'var(--accent)' }}>SEAL</div></div>
                  <div style={{ textAlign: 'right' }}><div style={{ fontWeight: '700' }}>ID 0427</div><div style={{ color: 'var(--muted)' }}>Verify online</div></div>
                </div>
              </div>
            </motion.div>
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow">05 · Certification</div>
              <h2>A credential employers can verify.</h2>
              <p style={{ margin: '16px 0', color: 'var(--ink-soft)' }}>Stack per-course certificates. Complete the full bundle. Earn the AI Skill Academy Master credential.</p>
              <div className="cert-features">
                <div className="cert-feat"><div className="check">✓</div><div><h4>Per-course certificates</h4><p>One for each completed course; stack them up.</p></div></div>
                <div className="cert-feat"><div className="check">✓</div><div><h4>Publicly verifiable</h4><p>Shareable URL with unique ID; LinkedIn-ready badge.</p></div></div>
                <div className="cert-feat"><div className="check">✓</div><div><h4>Graded capstone</h4><p>Reviewed by industry mentors — not just attendance.</p></div></div>
                <div className="cert-feat"><div className="check">✓</div><div><h4>Partner network</h4><p>Direct referrals into our 600+ hiring partners.</p></div></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <h2>Convinced? Start in the next cohort.</h2>
          <p>Cohort 04 begins Mon, Jul 6 · 12 seats remaining</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn btn-dark btn-lg" to="/enroll">Enroll Now</Link>
            <Link className="btn btn-lg" to="/courses" style={{ background: 'var(--white)' }}>Browse Courses</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
