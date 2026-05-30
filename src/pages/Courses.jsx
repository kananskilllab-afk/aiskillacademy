import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const courses = [
  {
    id: 'chatgpt',
    num: 'C1',
    day: 'Day 1',
    bg: 'var(--cream)',
    border: 'var(--border)',
    featured: false,
    level: 'Beginner',
    levelTag: 'tag-blue',
    title: 'ChatGPT Course for Professionals in Vadodara',
    desc: "Master the world's most widely used AI tool the right way. Built around the tasks professionals do every day: emails, reports, data, content, and workflows. Leave with the CREATE framework and a personal AI toolkit.",
    sessions: '6 sessions',
    hours: '2.5 Hours',
    extras: ['CREATE framework', 'Personal AI toolkit', 'Certificate'],
  },
  {
    id: 'notebooklm',
    num: 'C2',
    day: 'Day 2',
    bg: '#cfdbe1',
    border: 'var(--border)',
    featured: false,
    level: 'Beginner',
    levelTag: 'tag-blue',
    title: 'NotebookLM Course for Students in Vadodara',
    desc: 'Turn any document, PDF, website, or YouTube video into a structured, searchable research workspace. Compress hours of reading into minutes of insight. Built for students, researchers, and anyone who works with dense information.',
    sessions: '8 sessions',
    hours: '4 Hours',
    extras: ['Research workspace capstone', 'Audio overviews', 'Certificate'],
  },
  {
    id: 'job-search',
    num: 'C3',
    day: 'Day 3',
    bg: '#cfddc8',
    border: 'var(--border)',
    featured: false,
    level: 'All levels',
    levelTag: 'tag-green',
    title: 'AI for Job Search Course in Vadodara',
    desc: 'Use AI across every step of the hiring process — resume optimisation, cover letters, interview prep, LinkedIn, and outreach. Leave with a fully optimised job application profile ready to submit.',
    sessions: '8 sessions',
    hours: '4 Hours',
    extras: ['ATS-ready resume', 'LinkedIn rewrite', 'Certificate'],
  },
  {
    id: 'prompt-eng',
    num: 'C4',
    day: 'Day 4–5',
    bg: 'var(--ink)',
    border: '2px solid var(--paper)',
    featured: true,
    level: 'Beginner to Advanced',
    levelTag: 'tag-yellow',
    title: 'Prompt Engineering Course in Vadodara',
    desc: 'Join our Prompt Engineering course in Vadodara and learn to write prompts that work: structured, tested, and built for real professional use cases. Every AI tool runs on prompts, and the quality of what you get out depends entirely on what you put in. Complete this course in two focused days and walk away with a personal prompt library of 20+ tested prompts across 5 professional use cases.',
    sessions: '6 sessions',
    hours: '4 Hours',
    extras: ['20+ prompt library', 'Reasoning techniques', 'Certificate'],
  },
  {
    id: 'no-code',
    num: 'C5',
    day: 'Day 6',
    bg: '#f3dcc7',
    border: 'var(--border)',
    featured: false,
    level: 'Beginner',
    levelTag: 'tag-blue',
    title: 'No-Code Development Course in Vadodara',
    desc: 'Go from idea to a live, deployed application in a single day. Design a UI, connect a database, push to GitHub, and deploy live on Vercel — all without writing a single line of code.',
    sessions: '8 sessions',
    hours: '4 Hours',
    extras: ['Live deployed app', 'GitHub repo', 'Certificate'],
  },
];

export default function Courses() {
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span><span>Courses</span>
          </div>
          <span className="eyebrow" style={{ marginTop: '24px' }}>The Curriculum</span>
          <motion.div {...fadeInUp}>
            <h1>Five courses.<br />One complete AI toolkit.</h1>
            <p>
              Each course is a self-contained sprint — built around real professional tasks,
              not theoretical concepts. Pick one. Pick a few. Or take the full 5-course
              program and earn your AISkillAcademy certification.
            </p>
          </motion.div>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {courses.map((c, i) => (
            <motion.article
              key={c.id}
              className="course-row"
              style={{
                display: 'grid',
                gridTemplateColumns: '200px 1fr auto',
                gap: '32px',
                alignItems: 'center',
                padding: '32px',
                background: c.featured ? 'var(--ink)' : 'var(--white)',
                color: c.featured ? 'var(--paper)' : 'var(--ink)',
                border: c.featured ? '1px solid var(--ink)' : 'var(--border)',
                boxShadow: 'var(--shadow)',
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.08 }}
            >
              {/* Number block */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  background: c.bg,
                  border: c.featured ? '2px solid var(--paper)' : 'var(--border)',
                  padding: '24px',
                  aspectRatio: '1/1',
                  color: c.featured ? 'var(--white)' : 'var(--ink)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '52px', lineHeight: 1 }}>
                  {c.num}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.7 }}>
                  {c.day}
                </div>
              </div>

              {/* Info */}
              <div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  <span className={`tag ${c.levelTag}`}>{c.level}</span>
                  {c.featured && (
                    <span className="tag" style={{ background: 'var(--accent)', color: 'var(--cream)', borderColor: 'var(--accent)' }}>
                      Featured
                    </span>
                  )}
                  <span className="tag tag-outline" style={c.featured ? { borderColor: 'rgba(247,243,233,0.3)', color: 'rgba(247,243,233,0.7)' } : {}}>
                    {c.hours}
                  </span>
                  <span className="tag tag-outline" style={c.featured ? { borderColor: 'rgba(247,243,233,0.3)', color: 'rgba(247,243,233,0.7)' } : {}}>
                    {c.sessions}
                  </span>
                </div>
                <h3 style={{ marginBottom: '12px' }}>{c.title}</h3>
                <p style={{ color: c.featured ? 'rgba(247,243,233,0.82)' : 'var(--ink-soft)', marginBottom: '16px', maxWidth: '560px' }}>
                  {c.desc}
                </p>
                <div style={{
                  display: 'flex', gap: '16px', fontFamily: 'var(--font-mono)', fontSize: '12px',
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                  color: c.featured ? 'rgba(247,243,233,0.55)' : 'var(--muted)',
                  flexWrap: 'wrap',
                }}>
                  {c.extras.map((e) => <span key={e}>▸ {e}</span>)}
                </div>
              </div>

              {/* Price + CTA */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'stretch', minWidth: '148px' }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 700,
                  color: c.featured ? 'var(--accent)' : 'var(--ink)',
                }}>
                  ₹6,000
                </div>
                <Link className="btn btn-primary btn-sm" to={`/course-detail?c=${c.id}`}>
                  Details →
                </Link>
                <Link
                  className="btn btn-sm"
                  style={c.featured ? { background: 'var(--paper)', color: 'var(--ink)' } : {}}
                  to={`/enroll?course=${c.id}`}
                >
                  Enroll
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <motion.div
            className="bundle-cta"
            style={{
              background: 'var(--cream)',
              border: '2px solid var(--ink)',
              boxShadow: 'var(--shadow-lg)',
              padding: 'clamp(28px, 5vw, 56px)',
              display: 'grid',
              gridTemplateColumns: '1.5fr 1fr',
              gap: '40px',
              alignItems: 'center',
            }}
            {...fadeInUp}
          >
            <div>
              <div className="section-eyebrow" style={{ background: 'var(--accent)', color: 'var(--cream)' }}>
                Smart Bundle
              </div>
              <h2 style={{ margin: '20px 0 12px' }}>Take all 5. Save ₹9,000.</h2>
              <p style={{ color: 'var(--ink-soft)', maxWidth: '520px' }}>
                The full 5-course program — 24 hours across all five courses — is the most popular path,
                and it's required for your overall AISkillAcademy certification. Every course includes a
                hands-on capstone project you build and keep.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px, 6vw, 60px)', fontWeight: 700, lineHeight: 1 }}>
                ₹21,000
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: '8px' }}>
                All 5 courses · GST inclusive
              </div>
              <Link className="btn btn-primary btn-lg" to="/enroll?plan=full">
                Enroll in Full Bundle →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <h2>Still deciding?</h2>
          <p>Book a free 15-min counsellor call. We'll help you pick the right course or bundle for your goals.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn btn-dark btn-lg" to="/enroll">Talk to a counsellor →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
