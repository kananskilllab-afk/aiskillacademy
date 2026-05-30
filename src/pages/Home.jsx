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
    q: "Do I need to know coding to take these courses?",
    a: "No. Every course is designed for absolute beginners. Course 5 (No-Code AI) is literally about building AI products without code. Course 4 (Prompt Engineering) is the most technical, but still requires zero programming experience."
  },
  {
    q: "What is the delivery format — online or in-person?",
    a: "All cohorts are live online via Zoom, with a private community on Discord. Sessions are recorded so you never miss anything. Weekend and fast-track batches available — pick what suits you at enrollment."
  },
  {
    q: "How is the capstone evaluated?",
    a: "Each capstone is reviewed by two industry mentors using a published rubric. You'll receive written feedback within 5 business days, and a 30-minute 1:1 review call. Distinctions are awarded for top 15% submissions."
  },
  {
    q: "When does the next cohort start?",
    a: "Cohort 04 begins the first Monday of next month. We run new cohorts every 6 weeks. Pick your batch during enrollment — your seat is locked once payment is confirmed."
  },
  {
    q: "Is there a refund policy?",
    a: "Yes. Full refund within 7 days of cohort start if you've attended fewer than 3 sessions, no questions asked. After that, partial credit toward a future cohort is available case by case."
  },
  {
    q: "Will this help me actually get a job?",
    a: "Course 3 (AI-Powered Job Search) is built specifically for this — resume, interview, LinkedIn, outreach. Full Bundle members get direct referrals into our 600+ partner network. We don't promise jobs; we promise the sharpest job-hunt toolkit you'll ever own."
  },
  {
    q: "What if I miss a session?",
    a: "Every session is recorded and uploaded to the cohort portal within 24 hours. You also get re-attend privileges for 12 months on 4-Pack and Full Bundle — sit any future session live."
  }
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-list">
      {faqs.map((faq, i) => (
        <div key={i} className="faq-item">
          <button
            className="faq-q"
            onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
          >
            {faq.q}
            <span className="plus" style={{ fontSize: '1.2rem' }}>+</span>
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
                <div className="faq-a">{faq.a}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <motion.div {...fadeInUp} style={{ willChange: 'transform' }}>
              <span className="eyebrow">AI Skill Series · Cohort 04 · 2026</span>
              <h1>
                AI skills are<br />
                your <span className="hl">entry ticket</span><br />
                to the next <span className="ul">decade.</span>
              </h1>
              <p className="lead">
                Five hands-on courses. Twenty days. Industry-recognized certification.
                Built for students, job seekers, and working professionals who want to
                stay ahead of the AI curve — not chase it.
              </p>
              <div className="hero-ctas">
                <Link className="btn btn-primary btn-lg" to="/enroll">Enroll Now →</Link>
                <Link className="btn btn-dark btn-lg" to="/courses">View Courses ↓</Link>
              </div>
              <div className="trust-strip">
                <span>★ 600+ Industry Partners</span>
                <span>· Built by Kanan.co</span>
                <span>· 4.9 / 5 cohort rating</span>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ willChange: 'transform' }}
            >
              <div className="frame">
                <div className="grid-bg"></div>
                <svg viewBox="0 0 400 400" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
                  <circle cx="220" cy="200" r="140" fill="#ff4d2e" opacity="0.15"/>
                  <g transform="translate(140,90)">
                    <circle cx="80" cy="60" r="38" fill="#1a1a1a"/>
                    <path d="M30 220 Q30 130 80 130 Q130 130 130 220 Z" fill="#1a1a1a"/>
                    <rect x="22" y="200" width="116" height="70" fill="#ffffff" stroke="#1a1a1a" strokeWidth="3"/>
                    <rect x="22" y="270" width="116" height="8" fill="#1a1a1a"/>
                    <rect x="32" y="212" width="40" height="6" fill="#ff4d2e"/>
                    <rect x="32" y="224" width="80" height="4" fill="#1a1a1a"/>
                    <rect x="32" y="234" width="60" height="4" fill="#1a1a1a"/>
                    <rect x="32" y="244" width="70" height="4" fill="#1a1a1a"/>
                    <rect x="32" y="254" width="50" height="4" fill="#2a4cdb"/>
                    <circle cx="68" cy="58" r="4" fill="#ffffff"/>
                    <circle cx="92" cy="58" r="4" fill="#ffffff"/>
                  </g>
                  <g fill="#1a1a1a">
                    <path d="M340 60 L344 76 L360 80 L344 84 L340 100 L336 84 L320 80 L336 76 Z"/>
                    <path d="M60 320 L63 332 L75 335 L63 338 L60 350 L57 338 L45 335 L57 332 Z"/>
                    <path d="M330 320 L332 328 L340 330 L332 332 L330 340 L328 332 L320 330 L328 328 Z"/>
                  </g>
                </svg>
              </div>

              <motion.div
                className="float-card"
                style={{ top: '8%', left: '-6%' }}
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <span style={{ display: 'block', color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.1em' }}>▸ MODULE 03</span>
                Prompt anatomy
              </motion.div>
              <motion.div
                className="float-card"
                style={{ bottom: '12%', right: '-8%' }}
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              >
                <span style={{ display: 'block', color: 'var(--blue)', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.1em' }}>✓ COMPLETE</span>
                Capstone project
              </motion.div>
              <motion.div
                className="float-card"
                style={{ bottom: '32%', left: '-10%', transform: 'rotate(-4deg)' }}
                animate={{ y: [0, -8, 0], rotate: [-4, -2, -4] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 2 }}
              >
                <span style={{ display: 'block', color: 'var(--green)', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.1em' }}>↑ +47%</span>
                Productivity gain
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>Build with AI <span className="star">★</span> Learn the tools <span className="star">★</span> Get certified <span className="star">★</span> Hire-ready in 20 days <span className="star">★</span> Cohort 04 enrolling <span className="star">★</span></span>
          <span>Build with AI <span className="star">★</span> Learn the tools <span className="star">★</span> Get certified <span className="star">★</span> Hire-ready in 20 days <span className="star">★</span> Cohort 04 enrolling <span className="star">★</span></span>
        </div>
      </div>

      {/* ── STATS ── */}
      <section className="stats-strip" style={{ padding: 0 }}>
        <motion.div className="stats-row" variants={staggerContainer} initial="initial" whileInView="whileInView">
          {[
            { num: '95', sym: '%', label: 'of recruiters prefer AI-skilled candidates' },
            { num: '10',  sym: '×', label: 'faster output with AI workflows' },
            { num: '70',  sym: '%', label: 'jobs to be reshaped by AI by 2030' },
            { num: '#1',  sym: '',  label: 'most in-demand skill on LinkedIn' },
            { num: '0',   sym: '',  label: 'prerequisites — anyone can start' },
          ].map((stat, i) => (
            <motion.div key={i} className="stat" variants={fadeInUp}>
              <div className="stat-num">{stat.num}<span style={{ fontSize: '0.55em', fontStyle: 'normal' }}>{stat.sym}</span></div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── 01 · COURSES ── */}
      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <motion.div className="sec-head" {...fadeInUp}>
            <div className="section-eyebrow">01 · The Curriculum</div>
            <h2>Five courses. One complete AI toolkit.</h2>
            <p>Each course is hands-on, project-based, and ends with a capstone you can put on your CV. Pick one, pick four, or take the full bundle.</p>
          </motion.div>

          <motion.div className="course-grid" variants={staggerContainer} initial="initial" whileInView="whileInView">

            {/* C1 */}
            <motion.div variants={fadeInUp}>
              <Link className="course-card" to="/course-detail?c=chatgpt">
                <div className="icon-box" style={{ background: 'var(--cream)' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2"><path d="M12 2 L14 8 L20 9 L15.5 13 L17 19 L12 16 L7 19 L8.5 13 L4 9 L10 8 Z"/></svg>
                </div>
                <span className="num">C1 · 3 Days · Beginner</span>
                <h3>ChatGPT for Everyday Work</h3>
                <p className="desc">Master the conversational AI everyone is talking about. Write better, faster — for school, work, and side projects.</p>
                <div className="meta">
                  <span>3 modules</span>
                  <span>4 hrs</span>
                  <span>₹6K</span>
                </div>
                <span className="arrow">Course details →</span>
              </Link>
            </motion.div>

            {/* C2 */}
            <motion.div variants={fadeInUp}>
              <Link className="course-card" to="/course-detail?c=notebooklm">
                <div className="icon-box" style={{ background: '#dbe6ff' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2"><path d="M4 4h12l4 4v12H4z"/><path d="M16 4v4h4M8 12h8M8 16h6"/></svg>
                </div>
                <span className="num">C2 · 5 Days · Beginner</span>
                <h3>NotebookLM for Research</h3>
                <p className="desc">Turn 500-page PDFs into searchable insight. Synthesize research, prep for interviews, win debates.</p>
                <div className="meta">
                  <span>5 modules</span>
                  <span>6 hrs</span>
                  <span>₹6K</span>
                </div>
                <span className="arrow">Course details →</span>
              </Link>
            </motion.div>

            {/* C3 */}
            <motion.div variants={fadeInUp}>
              <Link className="course-card" to="/course-detail?c=job-search">
                <div className="icon-box" style={{ background: '#d4f0dd' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
                </div>
                <span className="num">C3 · 5 Days · All levels</span>
                <h3>AI-Powered Job Search</h3>
                <p className="desc">Resume tailoring, cover letters, mock interviews, LinkedIn rewrites — all done by AI, supervised by you.</p>
                <div className="meta">
                  <span>5 modules</span>
                  <span>7 hrs</span>
                  <span>₹6K</span>
                </div>
                <span className="arrow">Course details →</span>
              </Link>
            </motion.div>

            {/* C4 – featured */}
            <motion.div variants={fadeInUp}>
              <Link className="course-card featured" to="/course-detail?c=prompt-eng">
                <div className="icon-box">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><path d="m4 17 6-6-6-6"/><path d="M12 19h8"/></svg>
                </div>
                <span className="num">★ Featured · C4 · 5 Days</span>
                <h3>Prompt Engineering Deep Dive</h3>
                <p className="desc">Go from prompter to prompt engineer. Anatomy, chain-of-thought, agentic patterns, and reusable prompt systems.</p>
                <div className="meta">
                  <span>6 modules</span>
                  <span>5 hrs</span>
                  <span>Capstone</span>
                </div>
                <span className="arrow">Course details →</span>
              </Link>
            </motion.div>

            {/* C5 */}
            <motion.div variants={fadeInUp}>
              <Link className="course-card" to="/course-detail?c=no-code">
                <div className="icon-box" style={{ background: '#ffe8d6' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
                </div>
                <span className="num">C5 · 14 Days · Intermediate</span>
                <h3>Build Apps with No-Code AI</h3>
                <p className="desc">Ship a working AI product without writing code. From idea to deployed prototype in two weeks.</p>
                <div className="meta">
                  <span>8 modules</span>
                  <span>20 hrs</span>
                  <span>Capstone</span>
                </div>
                <span className="arrow">Course details →</span>
              </Link>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* ── 02 · FEATURED DEEP-DIVE (Prompt Eng) ── */}
      <section>
        <div className="wrap">
          <div
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 64px)', alignItems: 'center' }}
            className="featured-split"
          >
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow">02 · Featured Deep-Dive</div>
              <h2>Prompt engineering, taken seriously.</h2>
              <p style={{ margin: '16px 0 28px', color: 'var(--ink-soft)' }}>
                Most people prompt by guessing. We teach prompting as a craft — with reusable
                patterns, structured reasoning, and evaluation. The skill behind every AI
                product worth its salt.
              </p>

              <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
                {[
                  ["01", "Fundamentals", "Tokens, temperature, models, and why output varies."],
                  ["02", "Anatomy & structure", "Role, context, instruction, examples, format."],
                  ["03", "Advanced reasoning", "Chain-of-thought, ReAct, self-consistency, tree-of-thoughts."],
                  ["04", "Agentic patterns", "Tool use, planning, retrieval, multi-step workflows."],
                  ["05", "Evaluation", "Test sets, rubrics, A/B prompting, regression tracking."],
                  ["06", "Capstone", "Ship a domain-specific prompt library on GitHub."],
                ].map(([num, title, desc], i) => (
                  <li key={i} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', fontSize: '15px', lineHeight: '1.6' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: '700', color: 'var(--accent)', flexShrink: 0 }}>{num}</span>
                    <span><strong>{title}</strong> — {desc}</span>
                  </li>
                ))}
              </ul>

              <Link className="btn btn-primary" to="/course-detail?c=prompt-eng">Enroll in this course →</Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              style={{ willChange: 'transform' }}
            >
              <div style={{
                background: 'var(--white)',
                border: 'var(--border-thick)',
                boxShadow: 'var(--shadow-lg)',
                padding: '28px',
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                borderRadius: 0
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '12px', borderBottom: '2px dashed var(--ink)' }}>
                  <span style={{ fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase' }}>prompt.txt</span>
                  <span style={{ background: 'var(--green)', color: 'white', padding: '2px 8px', fontSize: '10px', fontWeight: '700' }}>✓ EVALUATED</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' }}>
                  <div><span style={{ background: '#ffd84d', padding: '1px 6px', fontWeight: '700' }}>[ROLE]</span> You are a senior data analyst at a SaaS company.</div>
                  <div><span style={{ background: '#ffe8d6', padding: '1px 6px', fontWeight: '700' }}>[CONTEXT]</span> Q3 churn rose to 4.2% from 3.1% last quarter.</div>
                  <div><span style={{ background: '#dbe6ff', padding: '1px 6px', fontWeight: '700' }}>[TASK]</span> Identify the top 3 hypotheses worth investigating.</div>
                  <div><span style={{ background: '#d4f0dd', padding: '1px 6px', fontWeight: '700' }}>[FORMAT]</span> Numbered list with one-sentence rationale each.</div>
                  <div><span style={{ background: '#ffcfc9', padding: '1px 6px', fontWeight: '700' }}>[CONSTRAINTS]</span> Don't speculate; flag if data is needed.</div>
                  <div style={{ marginTop: '8px', paddingTop: '12px', borderTop: '1px dashed var(--ink)', color: 'var(--muted)' }}>
                    → Output token cost: 312 · Latency: 1.4s
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 03 · WHO BENEFITS ── */}
      <section>
        <div className="wrap">
          <motion.div className="sec-head" {...fadeInUp}>
            <div className="section-eyebrow">03 · Who This Is For</div>
            <h2>Built for the next generation of AI-native professionals.</h2>
            <p>If you make decisions, write, design, sell, build, or learn — this is for you. No coding background required.</p>
          </motion.div>

          <motion.div className="persona-grid" variants={staggerContainer} initial="initial" whileInView="whileInView">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                ),
                label: 'UG / PG Students'
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
                ),
                label: 'Active Job Seekers'
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="0"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
                ),
                label: 'Working Professionals'
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
                ),
                label: 'Career Switchers'
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                ),
                label: 'Solo Freelancers'
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 10l4.553-2.07A1 1 0 0 1 21 8.845v6.31a1 1 0 0 1-1.447.894L15 14"/><rect x="1" y="6" width="15" height="12" rx="0"/></svg>
                ),
                label: 'Content Creators'
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                ),
                label: 'Founders & Operators'
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>
                ),
                label: 'Designers & Marketers'
              },
            ].map((p, i) => (
              <motion.div key={i} className="persona" variants={fadeInUp}>
                <div className="persona-icon">{p.icon}</div>
                <div className="persona-text">{p.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <Link className="btn btn-dark" to="/why">See all 15 personas →</Link>
          </div>
        </div>
      </section>

      {/* ── 04 · CERTIFICATE ── */}
      <section className="cert-section">
        <div className="wrap">
          <div className="cert-grid">
            <motion.div
              className="cert-visual"
              initial={{ opacity: 0, rotate: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, rotate: -1.5, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              style={{ willChange: 'transform' }}
            >
              <div style={{ textAlign: 'center', padding: '24px 16px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '8px' }}>— Certificate of Completion —</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '24px' }}>AI Skill Academy · Cohort 04</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: '700', marginBottom: '12px' }}>Awarded to</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '700', color: 'var(--accent)', marginBottom: '24px', lineHeight: '1' }}>Aanya Sharma</div>
                <div style={{ fontSize: '14px', maxWidth: '340px', margin: '0 auto 24px', color: 'var(--ink-soft)', lineHeight: '1.5' }}>
                  For successful completion of <strong>Prompt Engineering Deep Dive</strong> with distinction, including capstone evaluation.
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '24px', paddingTop: '20px', borderTop: '2px dashed var(--ink)', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  <div><div style={{ fontWeight: '700', marginBottom: '2px' }}>Sandeep Ojha</div><div style={{ color: 'var(--muted)' }}>VP</div></div>
                  <div><div style={{ width: '60px', height: '60px', border: '2px solid var(--ink)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontWeight: '700', transform: 'rotate(-8deg)', color: 'var(--accent)' }}>SEAL</div></div>
                  <div style={{ textAlign: 'right' }}><div style={{ fontWeight: '700', marginBottom: '2px' }}>ID 0427</div><div style={{ color: 'var(--muted)' }}>Verify online</div></div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeInUp}>
              <div className="section-eyebrow">04 · Certification</div>
              <h2>A credential employers can verify.</h2>
              <p style={{ margin: '16px 0', color: 'var(--ink-soft)' }}>
                Every course ends with a graded capstone and a per-course certificate.
                Complete the full bundle and earn the AI Skill Academy Master credential —
                recognized by 600+ industry partners.
              </p>
              <div className="cert-features">
                {[
                  { title: 'Per-course certificates', desc: 'One for each completed course; stack them up.' },
                  { title: 'Publicly verifiable', desc: 'Shareable URL with unique ID; LinkedIn-ready badge.' },
                  { title: 'Graded capstone', desc: 'Reviewed by industry mentors — not just attendance.' },
                  { title: 'Skill-based credential', desc: 'Demonstrates practical proficiency with industry AI tools.' },
                ].map((feat, i) => (
                  <div key={i} className="cert-feat">
                    <div className="check">✓</div>
                    <div><h4>{feat.title}</h4><p>{feat.desc}</p></div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 05 · TEAM PREVIEW ── */}
      <section>
        <div className="wrap">
          <motion.div className="sec-head" {...fadeInUp}>
            <div className="section-eyebrow">05 · Faculty</div>
            <h2>Taught by practitioners, not pundits.</h2>
            <p>Our eight facilitators have built and shipped AI products at startups, agencies, and Fortune-500s. They teach what they actually do, every week.</p>
          </motion.div>

          <motion.div className="team-grid" variants={staggerContainer} initial="initial" whileInView="whileInView">
            {[
              { initials: 'MJ', name: 'Mrinal Joshi',  title: 'Product & AI Strategy', role: 'PM',       bg: '#ffd1c4' },
              { initials: 'KP', name: 'Kirtan Patel',  title: 'AI Engineering Lead',   role: 'Lead',     bg: '#d4f0dd' },
              { initials: 'AR', name: 'Ananya Rao',    title: 'Prompt Systems Design', role: 'Prompt',   bg: '#dbe6ff' },
              { initials: 'VS', name: 'Vihaan Shah',   title: 'No-Code & Automation',  role: 'No-Code',  bg: '#fff7e0' },
            ].map((member, i) => (
              <motion.div key={i} className="team-card" variants={fadeInUp}>
                <div className="team-photo" style={{ background: member.bg }}>
                  <span className="initials">{member.initials}</span>
                  <span className="role-tag">{member.role}</span>
                </div>
                <div className="team-info">
                  <h4>{member.name}</h4>
                  <div className="title">{member.title}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <Link className="btn btn-dark" to="/team">Meet all 8 facilitators →</Link>
          </div>
        </div>
      </section>

      {/* ── 06 · PRICING ── */}
      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <motion.div className="sec-head center" {...fadeInUp}>
            <div className="section-eyebrow">06 · Pricing</div>
            <h2>Pay for what you need.</h2>
            <p>All prices include GST. Cohort fees lock in for 12 months — re-attend any session free.</p>
          </motion.div>

          <motion.div className="pricing-grid" variants={staggerContainer} initial="initial" whileInView="whileInView">

            {/* Single */}
            <motion.div className="price-card" variants={fadeInUp}>
              <div className="plan-name">Single Course</div>
              <div className="price"><span className="currency">₹</span>6,000</div>
              <div className="price-sub">Per course · Pick any one</div>
              <ul>
                <li>One course of your choice</li>
                <li>Live cohort access</li>
                <li>Per-course certificate</li>
                <li>Capstone review</li>
                <li className="dim">Re-attend privilege</li>
                <li className="dim">Master credential</li>
              </ul>
              <Link className="btn btn-dark" to="/enroll?plan=single">Choose Single →</Link>
            </motion.div>

            {/* 4-Pack featured */}
            <motion.div className="price-card featured" variants={fadeInUp}>
              <span className="popular-tag">★ Most Popular</span>
              <div className="plan-name">4-Pack</div>
              <div className="price"><span className="currency">₹</span>18,000</div>
              <div className="price-sub">Save ₹6,000 vs individual</div>
              <ul>
                <li>Any 4 courses</li>
                <li>Live cohort access</li>
                <li>Per-course certificates</li>
                <li>Capstone reviews</li>
                <li>Re-attend privilege (12 mo)</li>
                <li className="dim">Master credential</li>
              </ul>
              <Link className="btn btn-primary" to="/enroll?plan=4-pack">Choose 4-Pack →</Link>
            </motion.div>

            {/* Full Bundle */}
            <motion.div className="price-card" variants={fadeInUp}>
              <div className="plan-name">Full Bundle</div>
              <div className="price"><span className="currency">₹</span>33,000</div>
              <div className="price-sub">All 5 courses · Best value</div>
              <ul>
                <li>All 5 courses</li>
                <li>Live cohort access</li>
                <li>Per-course certificates</li>
                <li>Capstone reviews</li>
                <li>Re-attend privilege (12 mo)</li>
                <li>Master credential + partner referrals</li>
              </ul>
              <Link className="btn btn-dark" to="/enroll?plan=full">Choose Full →</Link>
            </motion.div>

          </motion.div>

          <p style={{ textAlign: 'center', marginTop: '32px', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            Need a corporate / team plan? <Link to="/contact" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Get in touch →</Link>
          </p>
        </div>
      </section>

      {/* ── 07 · FAQ ── */}
      <section>
        <div className="wrap" style={{ maxWidth: '880px' }}>
          <motion.div className="sec-head center" {...fadeInUp}>
            <div className="section-eyebrow">07 · FAQ</div>
            <h2>Questions, answered.</h2>
          </motion.div>

          <motion.div {...fadeInUp}>
            <FAQ />
          </motion.div>
        </div>
      </section>

      {/* ── 08 · CTA BAND ── */}
      <section className="cta-band">
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div {...fadeInUp}>
            <div className="section-eyebrow" style={{ background: 'var(--white)', color: 'var(--accent)' }}>08 · Take The Step</div>
            <h2 style={{ marginTop: '16px' }}>Start your AI journey today.</h2>
            <p>Cohort 04 has limited seats — early enrollment closes in 9 days. Counsellor calls within 24 hours of enrollment.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link className="btn btn-dark btn-lg" to="/enroll">Enroll Now →</Link>
              <Link className="btn btn-lg" to="/courses" style={{ background: 'var(--white)' }}>Browse Courses</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MOBILE STICKY CTA ── */}
      <div className="sticky-cta">
        <Link className="btn btn-primary" to="/enroll">Enroll Now — Cohort 04</Link>
      </div>

    </main>
  );
}
