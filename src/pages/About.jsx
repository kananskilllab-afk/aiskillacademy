import React, { useEffect } from 'react';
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

export default function About() {
  useEffect(() => {
    document.title = 'About AISkillAcademy';
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <span>About</span>
          </div>
          <motion.div {...fadeInUp} style={{ marginTop: '32px' }}>
            <div className="section-eyebrow">About AISkillAcademy</div>
            <h1>We Believe Every Learner Deserves to Be AI-Ready.</h1>
            <p style={{ maxWidth: '640px' }}>AIskillacademy is on a mission to replace outdated curricula with future-ready AI skills — practical, certifiable, and immediately applicable.</p>
          </motion.div>
        </div>
      </section>

      {/* OUR STORY */}
      <section>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 64px)', alignItems: 'start' }} className="featured-split">
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow">01 · Our Story</div>
              <h2>From Lab to AI Classroom.</h2>
              <p style={{ margin: '16px 0', color: 'var(--ink-soft)', lineHeight: '1.7' }}>
                For years, technology education focused on hardware, networking, and legacy software.
                These were valuable skills — but the industry has moved on. Today's employers are looking
                for professionals who can use AI tools fluently. Who can produce more, think faster, and
                adapt to a world where AI is embedded in every workflow.
              </p>
              <p style={{ color: 'var(--ink-soft)', lineHeight: '1.7' }}>
                AIskillacademy was built to close that gap. We developed our AI Tools module with one goal:
                give every learner the skills to work confidently in an AI-first world.
              </p>
            </motion.div>

            <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { num: '5', label: 'Industry-ready courses' },
                { num: '24', label: 'Hours of hands-on learning' },
                { num: '3', label: 'Batch formats to choose from' },
                { num: '0', label: 'Prerequisites required' },
              ].map((item, i) => (
                <motion.div key={i} variants={fadeInUp} style={{ display: 'flex', gap: '24px', alignItems: 'center', padding: '20px 24px', background: i % 2 === 0 ? 'var(--cream)' : 'var(--white)', border: 'var(--border)' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 52px)', fontWeight: '700', lineHeight: '1', color: 'var(--accent)', flexShrink: 0 }}>{item.num}</div>
                  <div style={{ fontWeight: '600', fontSize: '16px' }}>{item.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHAT MAKES US DIFFERENT */}
      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">02 · What Makes Us Different</div>
            <h2>Practical. Structured. Certifiable.</h2>
          </motion.div>

          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {[
              {
                num: '01',
                title: 'Real Tools, Not Theory',
                desc: 'Every course uses the actual AI tools that professionals use today — ChatGPT, NotebookLM, Jobscan, GitHub. You learn by doing, not by watching videos or slides.',
                color: 'var(--white)'
              },
              {
                num: '02',
                title: 'Capstone Projects in Every Course',
                desc: 'Every single course ends with a project you build yourself. By the time you finish the program, you have a portfolio of five real deliverables — not just a certificate.',
                color: 'var(--cream)'
              },
              {
                num: '03',
                title: 'Designed for All Learners',
                desc: 'Whether you are a final-year student, a mid-career professional, a job seeker, or someone returning to work after a break — our curriculum is structured to meet you where you are.',
                color: 'var(--white)'
              },
              {
                num: '04',
                title: 'Flexible Scheduling',
                desc: 'We offer Weekend Batches, Fast Track (Mon–Sat), and Online Portal options so your learning fits around your life — and not the other way around.',
                color: 'var(--cream)'
              },
            ].map((item, i) => (
              <motion.div key={i} className="card" variants={fadeInUp} style={{ background: item.color }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '64px', fontWeight: '700', lineHeight: '1', color: 'var(--accent)', marginBottom: '20px' }}>{item.num}</div>
                <h3 style={{ marginBottom: '12px' }}>{item.title}</h3>
                <p style={{ color: 'var(--ink-soft)', lineHeight: '1.6' }}>{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY WE BUILT IT */}
      <section>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 64px)', alignItems: 'center' }} className="featured-split">
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow">03 · The Mission</div>
              <h2>AI Skills Are No Longer Optional. They're the Entry Ticket.</h2>
              <p style={{ margin: '16px 0', color: 'var(--ink-soft)', lineHeight: '1.7' }}>
                We built this program because the gap was too obvious to ignore.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {[
                  'Students were finishing degrees without the skills the market is actively hiring for.',
                  'Professionals were being passed over as AI changed their industries.',
                  'Job seekers were sending out hundreds of applications without the tools to stand out.',
                ].map((item, i) => (
                  <li key={i} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', color: 'var(--ink-soft)', lineHeight: '1.6' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: '700', flexShrink: 0 }}>→</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: '20px', color: 'var(--ink-soft)', lineHeight: '1.7' }}>
                AISkillAcademy exists to change that.
              </p>
            </motion.div>

            <motion.div {...fadeInUp} style={{ background: 'var(--ink)', color: 'var(--paper)', padding: '40px', border: 'var(--border)', boxShadow: 'var(--shadow-lg)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: '700', color: 'var(--accent)', marginBottom: '20px', lineHeight: '1.2' }}>
                "The gap between 'I've heard of GPT' and 'I've shipped with GPT' is bigger than ever."
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(247,243,233,0.6)' }}>
                — AISkillAcademy, on why we built this
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COME MEET US */}
      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 64px)', alignItems: 'center' }} className="featured-split">
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow">04 · Visit Us</div>
              <h2>Come Meet Us.</h2>
              <p style={{ margin: '16px 0', color: 'var(--ink-soft)', lineHeight: '1.7' }}>
                Our team is available to answer any questions about the program, the curriculum,
                batch schedules, and fees. We will help you figure out where to start.
              </p>
              <div style={{ marginTop: '28px' }}>
                <Link className="btn btn-primary" to="/contact">Talk to an Advisor →</Link>
              </div>
            </motion.div>

            <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <motion.div variants={fadeInUp} style={{ padding: '20px 24px', background: 'var(--white)', border: 'var(--border)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '6px' }}>Address</div>
                <div style={{ fontWeight: '600', lineHeight: '1.5' }}>Kanan House, 2nd Floor, D-Wing, Trident Complex,<br />Opp. Adani Gas Station, Race Course Rd,<br />Vadiwadi, Vadodara, Gujarat – 390007</div>
              </motion.div>
              <motion.div variants={fadeInUp} style={{ padding: '20px 24px', background: 'var(--white)', border: 'var(--border)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '6px' }}>Phone / WhatsApp</div>
                <a href="tel:+917355573555" style={{ fontWeight: '600', color: 'var(--ink)', fontSize: '16px' }}>+91 73555 73555</a>
              </motion.div>
              <motion.div variants={fadeInUp} style={{ padding: '20px 24px', background: 'var(--white)', border: 'var(--border)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '6px' }}>Email</div>
                <a href="mailto:admissions@kanan.co" style={{ fontWeight: '600', color: 'var(--ink)', fontSize: '16px' }}>admissions@kanan.co</a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band">
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <h2>Ready to become AI-ready?</h2>
          <p>Batches are small and fill up fast. Talk to an advisor today.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn btn-dark btn-lg" to="/enroll">Book Your Seat Today</Link>
            <Link className="btn btn-lg" to="/courses" style={{ background: 'var(--white)' }}>Browse Courses</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
