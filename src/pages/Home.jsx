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

const courses = [
  {
    key: 'chatgpt', n: 'C1', tag: 'Course 01', meta: 'Day 1 · 2.5 Hours · Beginner',
    title: 'ChatGPT for Professionals',
    desc: 'Master AI-powered productivity for workplace excellence.',
    bg: 'var(--cream)',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2"><path d="M12 2 L14 8 L20 9 L15.5 13 L17 19 L12 16 L7 19 L8.5 13 L4 9 L10 8 Z"/></svg>,
  },
  {
    key: 'notebooklm', n: 'C2', tag: 'Course 02', meta: 'Day 2 · 4 Hours · Beginner',
    title: 'NotebookLM: Understand Anything',
    desc: 'Your AI-powered study and research companion.',
    bg: '#dbe6ff',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2"><path d="M4 4h12l4 4v12H4z"/><path d="M16 4v4h4M8 12h8M8 16h6"/></svg>,
  },
  {
    key: 'job-search', n: 'C3', tag: 'Course 03', meta: 'Day 3 · 4 Hours · All levels',
    title: 'AI for Job Search',
    desc: 'Find, apply, and land jobs faster with AI-powered tools.',
    bg: '#d4f0dd',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>,
  },
  {
    key: 'prompt-eng', n: 'C4', tag: '★ Course 04 · Featured', meta: 'Day 4–5 · 4 Hours · Beginner to Advanced',
    title: 'Prompt Engineering (Beginner to Advanced)',
    desc: 'The #1 skill of the AI era — from zero to expert.',
    featured: true,
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><path d="m4 17 6-6-6-6"/><path d="M12 19h8"/></svg>,
  },
  {
    key: 'no-code', n: 'C5', tag: 'Course 05', meta: 'Day 6 · 4 Hours · Beginner',
    title: 'No-Code Development (Vibe Coding)',
    desc: 'Build apps and automate workflows. Zero coding required.',
    bg: '#ffe8d6',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  },
];

const personas = [
  { label: 'Students (UG/PG)', desc: 'Use NotebookLM to ace research, AI job-search tools to land co-ops and placements, and ChatGPT to write sharper SOPs and assignments.' },
  { label: 'Working Professionals', desc: 'Automate repetitive tasks, produce better work in less time, and position yourself as an AI-forward professional in your organisation.' },
  { label: 'Job Seekers & Fresh Graduates', desc: 'Build an AI-optimised resume, nail mock interviews with AI tools, and apply to 3x more jobs in the same amount of time.' },
  { label: 'Freelancers & Entrepreneurs', desc: 'Build MVPs without a developer, automate client workflows, and produce marketing content at scale — without writing a single line of code.' },
  { label: 'Homemakers Returning to Work', desc: 'Rebuild your professional confidence with modern, practical skills that are immediately valued in today’s job market.' },
  { label: 'B2B Partners & Counsellors', desc: 'Position your institution around a promise parents and students are actively looking for: graduates who are AI-ready before they enter the workforce.' },
];

const deliverables = [
  'A personal AI-powered productivity toolkit — resume, LinkedIn bio, and email templates.',
  'A complete research workspace built in NotebookLM.',
  'An optimised job application portfolio — resume, cover letter, and LinkedIn profile.',
  'A personal prompt library with 20+ tested prompts across 5 professional use cases.',
  'A live, deployed mini-application built without writing code.',
];

const batches = [
  { name: 'Weekend Batch', schedule: 'Sundays', duration: '6 Weekends', note: 'Ideal for working professionals and students who can’t commit to weekdays.' },
  { name: 'Fast Track', schedule: 'Monday to Saturday', duration: '6 Days', note: 'Complete the full program in 6 focused days. Best for job seekers and those between roles.' },
  { name: 'Online Portal', schedule: 'Self-paced', duration: 'Flexible', note: 'Access the full course material on your own schedule through our online learning portal.' },
];

export default function Home() {
  return (
    <main>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <motion.div {...fadeInUp} style={{ willChange: 'transform' }}>
              <span className="eyebrow">AI Skills Training · Vadodara</span>
              <h1>
                The job market<br />
                has <span className="hl">changed.</span><br />
                Have your <span className="ul">skills?</span>
              </h1>
              <p className="lead">
                Master the AI tools that employers are hiring for — in just 6 days.
                Five industry-ready courses for students, professionals, job seekers,
                and entrepreneurs. No technical background required. Just the drive to
                stay ahead.
              </p>
              <div className="hero-ctas">
                <Link className="btn btn-primary btn-lg" to="/contact">Talk to an Advisor →</Link>
                <Link className="btn btn-dark btn-lg" to="/courses">View Courses ↓</Link>
              </div>
              <div className="trust-strip">
                <span>★ 5 Courses · 24 Learning Hours</span>
                <span>· Hands-On & Capstone Projects</span>
                <span>· Certification Included</span>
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
                <span style={{ display: 'block', color: 'var(--green)', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.1em' }}>✓ CERTIFIED</span>
                In just 6 days
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>Build with AI <span className="star">★</span> Learn the tools <span className="star">★</span> Get certified <span className="star">★</span> Hire-ready in 6 days <span className="star">★</span> 5 courses · 24 hours <span className="star">★</span></span>
          <span>Build with AI <span className="star">★</span> Learn the tools <span className="star">★</span> Get certified <span className="star">★</span> Hire-ready in 6 days <span className="star">★</span> 5 courses · 24 hours <span className="star">★</span></span>
        </div>
      </div>

      {/* ── STATS ── */}
      <section className="stats-strip" style={{ padding: 0 }}>
        <motion.div className="stats-row" variants={staggerContainer} initial="initial" whileInView="whileInView">
          {[
            { num: '5',  sym: '',  label: 'industry-ready AI courses' },
            { num: '24', sym: '',  label: 'hours of hands-on learning' },
            { num: '70', sym: '%', label: 'less time on job applications with AI' },
            { num: '10', sym: '×', label: 'faster research & content output' },
            { num: '#1', sym: '',  label: 'most in-demand skill set today' },
          ].map((stat, i) => (
            <motion.div key={i} className="stat" variants={fadeInUp}>
              <div className="stat-num">{stat.num}<span style={{ fontSize: '0.55em', fontStyle: 'normal' }}>{stat.sym}</span></div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── 00 · AI IS THE PRESENT ── */}
      <section>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 64px)', alignItems: 'center' }} className="featured-split">
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow">AI Is the Present. Not the Future.</div>
              <h2 style={{ marginTop: '12px' }}>Every industry is already using AI.</h2>
            </motion.div>
            <motion.div {...fadeInUp}>
              <p style={{ color: 'var(--ink-soft)', lineHeight: '1.75', fontSize: 'clamp(1rem, 1.4vw, 1.1rem)' }}>
                Finance, marketing, healthcare, education, logistics — every field is using AI
                tools to get more done, faster. The professionals who understand and use these
                tools are getting hired, promoted, and asked for by name.
              </p>
              <p style={{ color: 'var(--ink-soft)', lineHeight: '1.75', marginTop: '16px' }}>
                The question isn’t whether AI will affect your career. It already has. At AISkillAcademy
                we teach the most powerful AI tools available today — not theory, but real skills you can
                apply from day one.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 01 · COURSES ── */}
      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <motion.div className="sec-head" {...fadeInUp}>
            <div className="section-eyebrow">01 · The Curriculum</div>
            <h2>5 Courses. 24 Hours. Certified.</h2>
            <p>Each course is built for real-world application — with hands-on exercises, a mini project, and a capstone you can add to your portfolio.</p>
          </motion.div>

          <motion.div className="course-grid" variants={staggerContainer} initial="initial" whileInView="whileInView">
            {courses.map((c) => (
              <motion.div key={c.key} variants={fadeInUp}>
                <Link className={`course-card${c.featured ? ' featured' : ''}`} to={`/course-detail?c=${c.key}`}>
                  <div className="icon-box" style={c.featured ? {} : { background: c.bg }}>
                    {c.icon}
                  </div>
                  <span className="num">{c.tag} · {c.meta}</span>
                  <h3>{c.title}</h3>
                  <p className="desc">{c.desc}</p>
                  <div className="meta">
                    <span>{c.meta.split(' · ')[0]}</span>
                    <span>{c.meta.split(' · ')[1]}</span>
                    <span>Capstone</span>
                  </div>
                  <span className="arrow">Learn more →</span>
                </Link>
              </motion.div>
            ))}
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
                patterns, structured reasoning, and testing. The #1 skill of the AI era, from
                zero to expert.
              </p>

              <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
                {[
                  ["01", "Fundamentals of prompting", "Prompt components, role-based prompting, and weak vs strong prompts."],
                  ["02", "Prompt anatomy & structure", "The 6 building blocks, zero-shot vs few-shot, and prompt iteration."],
                  ["03", "Advanced reasoning labs", "Chain-of-Thought, Tree-of-Thought, and prompt chaining workflows."],
                  ["04", "Multimodal & tool-based", "Image and document analysis, code generation, agentic workflows."],
                  ["05", "Systems, ethics & deployment", "Prompt-injection defence, red-team tests, and reusable libraries."],
                  ["06", "Capstone", "Build a personal library of 20+ tested prompts you keep and expand."],
                ].map(([num, title, desc], i) => (
                  <li key={i} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', fontSize: '15px', lineHeight: '1.6' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: '700', color: 'var(--accent)', flexShrink: 0 }}>{num}</span>
                    <span><strong>{title}</strong> — {desc}</span>
                  </li>
                ))}
              </ul>

              <Link className="btn btn-primary" to="/course-detail?c=prompt-eng">Explore this course →</Link>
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
                  <span style={{ background: 'var(--green)', color: 'white', padding: '2px 8px', fontSize: '10px', fontWeight: '700' }}>✓ TESTED</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: '1.6' }}>
                  <div><span style={{ background: '#ffd84d', padding: '1px 6px', fontWeight: '700' }}>[ROLE]</span> You are a senior data analyst at a SaaS company.</div>
                  <div><span style={{ background: '#ffe8d6', padding: '1px 6px', fontWeight: '700' }}>[CONTEXT]</span> Q3 churn rose to 4.2% from 3.1% last quarter.</div>
                  <div><span style={{ background: '#dbe6ff', padding: '1px 6px', fontWeight: '700' }}>[TASK]</span> Identify the top 3 hypotheses worth investigating.</div>
                  <div><span style={{ background: '#d4f0dd', padding: '1px 6px', fontWeight: '700' }}>[FORMAT]</span> Numbered list with one-sentence rationale each.</div>
                  <div><span style={{ background: '#ffcfc9', padding: '1px 6px', fontWeight: '700' }}>[CONSTRAINTS]</span> Don't speculate; flag if data is needed.</div>
                  <div style={{ marginTop: '8px', paddingTop: '12px', borderTop: '1px dashed var(--ink)', color: 'var(--muted)' }}>
                    → A structured, tested prompt — not a lucky guess.
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 03 · WHAT YOU WALK AWAY WITH ── */}
      <section style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 'clamp(32px, 5vw, 64px)', alignItems: 'center' }} className="featured-split">
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow" style={{ background: 'rgba(200,122,78,0.2)', color: 'var(--accent-soft)' }}>03 · Outcomes</div>
              <h2 style={{ color: 'var(--paper)', marginTop: '12px' }}>Not just a certificate. A skill set.</h2>
              <p style={{ color: 'rgba(247,243,233,0.72)', lineHeight: '1.7', marginTop: '16px' }}>
                Every course ends with a capstone project that you build, own, and showcase.
                By the end of the program, you walk away with a real portfolio of work.
              </p>
            </motion.div>
            <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {deliverables.map((d, i) => (
                <motion.div key={i} variants={fadeInUp} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', padding: '18px 20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ width: '28px', height: '28px', background: 'var(--accent)', color: 'var(--cream)', display: 'grid', placeItems: 'center', borderRadius: '50%', flexShrink: 0, fontWeight: '700', fontSize: '13px' }}>✓</div>
                  <div style={{ fontSize: '15px', lineHeight: '1.6', color: 'rgba(247,243,233,0.9)' }}>{d}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 04 · WHO THIS IS FOR ── */}
      <section>
        <div className="wrap">
          <motion.div className="sec-head" {...fadeInUp}>
            <div className="section-eyebrow">04 · Who This Is For</div>
            <h2>Built for every stage of your career.</h2>
            <p>Whatever your starting point, the curriculum is structured to meet you where you are. No coding background required.</p>
          </motion.div>

          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {personas.map((p, i) => (
              <motion.div key={i} className="card" variants={fadeInUp} style={{ display: 'flex', gap: '18px', alignItems: 'flex-start' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--primary-soft)', color: 'var(--primary-dark)', display: 'grid', placeItems: 'center', borderRadius: '50%', flexShrink: 0, fontWeight: '700', fontFamily: 'var(--font-display)', fontSize: '18px' }}>{p.label[0]}</div>
                <div>
                  <h4 style={{ marginBottom: '6px' }}>{p.label}</h4>
                  <p style={{ color: 'var(--ink-soft)', fontSize: '15px', lineHeight: '1.6' }}>{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <Link className="btn btn-dark" to="/why">Why AISkillAcademy? →</Link>
          </div>
        </div>
      </section>

      {/* ── 05 · CERTIFICATE ── */}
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
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '24px' }}>AISkillAcademy · Vadodara</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: '700', marginBottom: '12px' }}>Awarded to</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '700', color: 'var(--accent)', marginBottom: '24px', lineHeight: '1' }}>Your Name Here</div>
                <div style={{ fontSize: '14px', maxWidth: '340px', margin: '0 auto 24px', color: 'var(--ink-soft)', lineHeight: '1.5' }}>
                  For successful completion of the <strong>AI Tools program</strong>, including all five capstone submissions.
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '24px', paddingTop: '20px', borderTop: '2px dashed var(--ink)', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  <div><div style={{ fontWeight: '700', marginBottom: '2px' }}>AISkillAcademy</div><div style={{ color: 'var(--muted)' }}>Authorised Signatory</div></div>
                  <div><div style={{ width: '60px', height: '60px', border: '2px solid var(--ink)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontWeight: '700', transform: 'rotate(-8deg)', color: 'var(--accent)' }}>SEAL</div></div>
                  <div style={{ textAlign: 'right' }}><div style={{ fontWeight: '700', marginBottom: '2px' }}>5 Courses</div><div style={{ color: 'var(--muted)' }}>24 Hours</div></div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeInUp}>
              <div className="section-eyebrow">05 · Certification</div>
              <h2>A skill-based credential, earned by doing.</h2>
              <p style={{ margin: '16px 0', color: 'var(--ink-soft)' }}>
                Every course ends with a graded capstone. Complete the full 5-course program —
                including capstone submission — and earn your AISkillAcademy certification: proof
                of practical proficiency with the AI tools employers use today.
              </p>
              <div className="cert-features">
                {[
                  { title: 'Issued on completion', desc: 'Awarded after you finish the program, including capstone submission.' },
                  { title: 'Skill-based credential', desc: 'Demonstrates practical proficiency with industry AI tools.' },
                  { title: 'A portfolio, not just paper', desc: 'Five real capstone deliverables you build and own.' },
                  { title: 'Industry-relevant', desc: 'Covers the exact tools employers, clients, and hiring managers ask for now.' },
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

      {/* ── 06 · FACULTY PREVIEW ── */}
      <section>
        <div className="wrap">
          <motion.div className="sec-head" {...fadeInUp}>
            <div className="section-eyebrow">06 · Faculty</div>
            <h2>Learn from people who work with AI every day.</h2>
            <p>Our trainers are practitioners first. Each one brings hands-on experience with the tools and workflows they teach — so the classroom reflects what is actually happening in the workplace.</p>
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
            <Link className="btn btn-dark" to="/team">Meet the team →</Link>
          </div>
        </div>
      </section>

      {/* ── 07 · BATCHES & SCHEDULE ── */}
      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <motion.div className="sec-head center" {...fadeInUp}>
            <div className="section-eyebrow">07 · Batches</div>
            <h2>Flexible batches to fit your schedule.</h2>
            <p>We keep our batch sizes small and our fees transparent. Pick the format that fits your life.</p>
          </motion.div>

          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            {batches.map((b, i) => (
              <motion.div key={i} className="card" variants={fadeInUp} style={{ display: 'flex', flexDirection: 'column', gap: '10px', background: i === 1 ? 'var(--cream)' : 'var(--white)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>Format</div>
                <h3 style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.3rem)' }}>{b.name}</h3>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', margin: '4px 0 8px' }}>
                  <span className="tag tag-outline">{b.schedule}</span>
                  <span className="tag tag-outline">{b.duration}</span>
                </div>
                <p style={{ color: 'var(--ink-soft)', fontSize: '15px', lineHeight: '1.6' }}>{b.note}</p>
              </motion.div>
            ))}
          </motion.div>

          <p style={{ textAlign: 'center', marginTop: '32px', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            Want the full fee breakdown? <Link to="/contact" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Enquire about fees →</Link>
          </p>
        </div>
      </section>

      {/* ── 08 · TESTIMONIALS ── */}
      <section>
        <div className="wrap" style={{ maxWidth: '880px', textAlign: 'center' }}>
          <motion.div className="sec-head center" {...fadeInUp}>
            <div className="section-eyebrow">08 · Learners</div>
            <h2>Hear from our learners.</h2>
          </motion.div>
          <motion.div {...fadeInUp} style={{ background: 'var(--cream)', border: 'var(--border)', boxShadow: 'var(--shadow-sm)', padding: 'clamp(28px, 5vw, 48px)' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: '700', lineHeight: '1.4', color: 'var(--ink)' }}>
              Our first batch is enrolling now.
            </div>
            <p style={{ color: 'var(--ink-soft)', marginTop: '12px' }}>
              Learner stories will be added here as our first batch completes the program. Want to be one of them?
            </p>
            <div style={{ marginTop: '24px' }}>
              <Link className="btn btn-primary" to="/enroll">Book your seat →</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 09 · FAQ ── */}
      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap" style={{ maxWidth: '880px' }}>
          <motion.div className="sec-head center" {...fadeInUp}>
            <div className="section-eyebrow">09 · FAQ</div>
            <h2>Questions, answered.</h2>
          </motion.div>

          <motion.div {...fadeInUp}>
            <FAQ />
          </motion.div>
        </div>
      </section>

      {/* ── 10 · CTA BAND ── */}
      <section className="cta-band">
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div {...fadeInUp}>
            <div className="section-eyebrow" style={{ background: 'var(--white)', color: 'var(--accent)' }}>10 · Take The Step</div>
            <h2 style={{ marginTop: '16px' }}>Ready to become AI-ready?</h2>
            <p>Batches are small and fill up. Whether you're a student, a professional, or someone restarting your career, now is the right time to build skills the market is actively hiring for.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link className="btn btn-dark btn-lg" to="/enroll">Book Your Seat Today</Link>
              <Link className="btn btn-lg" to="/courses" style={{ background: 'var(--white)' }}>Browse Courses</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MOBILE STICKY CTA ── */}
      <div className="sticky-cta">
        <Link className="btn btn-primary" to="/enroll">Book Your Seat</Link>
      </div>

    </main>
  );
}
