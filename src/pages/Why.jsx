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

const howWeTeach = [
  { num: '01', color: 'var(--accent)', title: 'Needs-First Curriculum', desc: 'Every topic, tool, and technique in our curriculum was chosen because it solves a problem that students, professionals, and job seekers face at work.' },
  { num: '02', color: 'var(--blue)', title: 'Hands-On Learning', desc: 'Every session includes live demos, guided exercises, and tool walkthroughs. You work with the actual AI tools — ChatGPT, NotebookLM, GitHub — not simulated environments.' },
  { num: '03', color: 'var(--green)', title: 'Capstone in Every Course', desc: 'Each of our 5 courses ends with a capstone project you build yourself. By the end of the program, you have a portfolio to showcase straight away.' },
  { num: '04', color: 'var(--accent)', title: 'Continuously Updated Content', desc: 'AI tools evolve fast. Our curriculum is reviewed and updated regularly to ensure what you learn today is relevant to what employers and industries expect right now.' },
  { num: '05', color: 'var(--accent)', title: 'Support Beyond the Classroom', desc: 'Our team is available after class for follow-up questions, capstone guidance, and practical advice on applying your skills at work.', dark: true },
];

const setsApart = [
  { title: 'We Teach Tools, Not Concepts', desc: 'Most AI courses teach you how AI works. We teach you how to use it. Every course is built around the tools professionals actually use: ChatGPT, NotebookLM, prompt-engineering frameworks, no-code builders, and AI-powered job-search platforms.' },
  { title: 'You Leave With Actual Deliverables', desc: 'At the end of the program you have an AI productivity toolkit, a research workspace, an optimised job application profile, a personal prompt library, and a live deployed application.' },
  { title: 'No Tech Background Needed', desc: 'No computer science degree. No prior coding experience. Our courses are structured for final-year students, mid-career professionals, job seekers, and people returning to work after a break.' },
  { title: 'Small Batches. Individual Attention', desc: 'We keep batch sizes small so every learner gets time and attention. Questions are expected. No one is moved on until the group is ready.' },
  { title: 'In-Person Training', desc: 'We offer face-to-face training at our coaching centre. You learn alongside peers, ask questions in real time, and get a guided experience that a pre-recorded video cannot offer.' },
  { title: 'Certified and Industry-Relevant', desc: 'Every learner who completes the program receives a certification from AISkillAcademy. The skills covered are the ones employers, clients, and hiring managers are asking for now.' },
];

const learners = [
  { label: 'Students (UG/PG)', desc: 'You are entering a job market that expects AI fluency. We give you the tools, the projects, and the certification to stand out before you graduate.' },
  { label: 'Working Professionals', desc: 'We help you do your existing job better — faster output, sharper work, and the confidence to use AI where your colleagues are still figuring it out.' },
  { label: 'Job Seekers & Fresh Graduates', desc: 'We help you build an AI-optimised resume, prepare for interviews using AI tools, and apply to more roles in less time.' },
  { label: 'Freelancers & Entrepreneurs', desc: 'We help you use AI to produce content faster, build products without hiring a developer, and deliver more to your clients.' },
  { label: 'Homemakers Returning to Work', desc: 'We help you re-enter the workforce with skills that are in demand right now — no matter how long you have been away.' },
  { label: 'B2B Partners & Counsellors', desc: 'We help you go beyond counselling and make “AI-ready students” the promise your institution is known for.' },
];

const programCourses = [
  { key: 'chatgpt', title: 'ChatGPT for Professionals', hours: '2.5 Hours' },
  { key: 'notebooklm', title: 'NotebookLM for Students', hours: '4 Hours' },
  { key: 'job-search', title: 'AI for Job Search', hours: '4 Hours' },
  { key: 'prompt-eng', title: 'Prompt Engineering (Beginner to Advanced)', hours: '4 Hours' },
  { key: 'no-code', title: 'No-Code Development (Vibe Coding)', hours: '4 Hours' },
];

const batches = [
  { name: 'Weekend Batch', schedule: 'Sundays', note: 'Ideal for working professionals and students who cannot commit to weekdays.' },
  { name: 'Fast Track', schedule: 'Monday to Saturday', note: 'Complete the full program in 6 focused days. Best for job seekers and those between roles.' },
  { name: 'Online Portal', schedule: 'Flexible, self-paced', note: 'Access course material on your own schedule through our online learning portal.' },
];

export default function Why() {
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <span>Why AISkillAcademy</span>
          </div>
          <span className="eyebrow" style={{ marginTop: '24px' }}>Why choose us</span>
          <motion.div {...fadeInUp}>
            <h1>Why AISkillAcademy?</h1>
            <p>
              There is no shortage of AI courses online. What is rare is a program structured around
              what you actually need to do — not just what AI can theoretically do. AISkillAcademy was
              built from the ground up to be practical, focused, and immediately applicable.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="stats-strip" style={{ padding: '0' }}>
        <div className="stats-row">
          <div className="stat"><div className="stat-num">5</div><div className="stat-label">industry-ready AI courses</div></div>
          <div className="stat"><div className="stat-num">24</div><div className="stat-label">hours of hands-on learning</div></div>
          <div className="stat"><div className="stat-num">70<span style={{ fontSize: '0.5em' }}>%</span></div><div className="stat-label">less time on job applications with AI</div></div>
          <div className="stat"><div className="stat-num">10<span style={{ fontSize: '0.5em' }}>×</span></div><div className="stat-label">faster research & content output</div></div>
          <div className="stat"><div className="stat-num">#1</div><div className="stat-label">most in-demand skill set today</div></div>
        </div>
      </section>

      {/* 01 · HOW WE TEACH */}
      <section>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">01 · How We Teach</div>
            <h2>You learn best by doing.</h2>
            <p>Every course is designed around one principle. Here is what that looks like in every session we run.</p>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '22px' }}
          >
            {howWeTeach.map((c, i) => (
              <motion.div key={i} className="card" variants={fadeInUp} style={c.dark ? { background: 'var(--ink)', color: 'var(--paper)' } : {}}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 700, lineHeight: 1, color: c.color, marginBottom: '16px' }}>{c.num}</div>
                <h3 style={{ marginBottom: '12px' }}>{c.title}</h3>
                <p style={{ color: c.dark ? 'rgba(247,243,233,0.82)' : 'var(--ink-soft)' }}>{c.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 02 · WHAT SETS US APART */}
      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">02 · What Sets Us Apart</div>
            <h2>Plenty of platforms offer AI courses.</h2>
            <p>Here is what makes ours worth your time.</p>
          </motion.div>
          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {setsApart.map((c, i) => (
              <motion.div key={i} className="card" variants={fadeInUp}>
                <div style={{ width: '8px', height: '8px', background: 'var(--accent)', borderRadius: '50%', marginBottom: '16px' }} />
                <h3 style={{ marginBottom: '12px', fontSize: 'clamp(1.1rem, 1.8vw, 1.3rem)' }}>{c.title}</h3>
                <p style={{ color: 'var(--ink-soft)', fontSize: '15px', lineHeight: '1.6' }}>{c.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 03 · BUILT FOR EVERY LEARNER */}
      <section>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">03 · Built for Every Kind of Learner</div>
            <h2>Built for anyone who wants to stay relevant.</h2>
            <p>AISkillAcademy is not built for one type of learner. It is built for anyone who wants to stay relevant, competitive, and confident in a world where AI is no longer optional.</p>
          </motion.div>
          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {learners.map((p, i) => (
              <motion.div key={i} className="card" variants={fadeInUp} style={{ display: 'flex', gap: '18px', alignItems: 'flex-start' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--primary-soft)', color: 'var(--primary-dark)', display: 'grid', placeItems: 'center', borderRadius: '50%', flexShrink: 0, fontWeight: '700', fontFamily: 'var(--font-display)', fontSize: '18px' }}>{p.label[0]}</div>
                <div>
                  <h4 style={{ marginBottom: '6px' }}>{p.label}</h4>
                  <p style={{ color: 'var(--ink-soft)', fontSize: '15px', lineHeight: '1.6' }}>{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 04 · THE PROGRAM AT A GLANCE */}
      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">04 · The Program</div>
            <h2>5 Courses. 24 Hours. Fully Certified.</h2>
          </motion.div>

          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" style={{ display: 'flex', flexDirection: 'column', gap: '2px', maxWidth: '820px', margin: '0 auto' }}>
            {programCourses.map((c, i) => (
              <motion.div key={c.key} variants={fadeInUp}>
                <Link
                  to={`/course-detail?c=${c.key}`}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', padding: '20px 24px', background: 'var(--white)', border: 'var(--border)', color: 'var(--ink)', textDecoration: 'none' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)', fontSize: '13px' }}>0{i + 1}</span>
                    <span style={{ fontWeight: 600 }}>{c.title}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
                    <span className="tag tag-outline">{c.hours}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--green)' }}>Capstone ✓</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <Link className="btn btn-primary" to="/courses">View All Courses →</Link>
          </div>
        </div>
      </section>

      {/* 05 · FLEXIBLE BATCHES */}
      <section>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">05 · Flexible Batch Options</div>
            <h2>Learn on your terms.</h2>
            <p>We know your schedule is not blank. That is why we offer three ways to learn.</p>
          </motion.div>
          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            {batches.map((b, i) => (
              <motion.div key={i} className="card" variants={fadeInUp} style={{ background: i === 1 ? 'var(--cream)' : 'var(--white)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '8px' }}>{b.schedule}</div>
                <h3 style={{ marginBottom: '12px' }}>{b.name}</h3>
                <p style={{ color: 'var(--ink-soft)', fontSize: '15px', lineHeight: '1.6' }}>{b.note}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 06 · CERTIFICATION */}
      <section className="cert-section">
        <div className="wrap">
          <div className="cert-grid">
            <motion.div {...fadeInUp} className="cert-visual">
              <div style={{ textAlign: 'center', padding: '24px 16px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '8px' }}>— Certificate —</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '24px' }}>AISkillAcademy · Vadodara</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: '700', marginBottom: '12px' }}>Awarded to</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '700', color: 'var(--accent)', marginBottom: '24px', lineHeight: '1' }}>Your Name Here</div>
                <div style={{ fontSize: '14px', maxWidth: '340px', margin: '0 auto 24px', color: 'var(--ink-soft)', lineHeight: '1.5' }}>For successful completion of the AI Tools program, including capstone submission.</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '24px', paddingTop: '20px', borderTop: '2px dashed var(--ink)', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  <div><div style={{ fontWeight: '700' }}>AISkillAcademy</div><div style={{ color: 'var(--muted)' }}>Authorised Signatory</div></div>
                  <div><div style={{ width: '60px', height: '60px', border: '2px solid var(--ink)', borderRadius: '50%', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontWeight: '700', transform: 'rotate(-8deg)', color: 'var(--accent)' }}>SEAL</div></div>
                  <div style={{ textAlign: 'right' }}><div style={{ fontWeight: '700' }}>5 Courses</div><div style={{ color: 'var(--muted)' }}>24 Hours</div></div>
                </div>
              </div>
            </motion.div>
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow">06 · Certification</div>
              <h2>Certified and industry-relevant.</h2>
              <p style={{ margin: '16px 0', color: 'var(--ink-soft)' }}>Every learner who completes the program receives a certification from AISkillAcademy. The skills covered are the ones employers, clients, and hiring managers are asking for right now.</p>
              <div className="cert-features">
                <div className="cert-feat"><div className="check">✓</div><div><h4>Issued on completion</h4><p>Awarded after you finish the program, including capstone submission.</p></div></div>
                <div className="cert-feat"><div className="check">✓</div><div><h4>Skill-based credential</h4><p>Demonstrates practical proficiency with industry AI tools.</p></div></div>
                <div className="cert-feat"><div className="check">✓</div><div><h4>A portfolio, not just paper</h4><p>Five real capstone deliverables you build and own.</p></div></div>
                <div className="cert-feat"><div className="check">✓</div><div><h4>In-person, small batches</h4><p>Face-to-face training with individual attention at our Vadodara centre.</p></div></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRAINERS */}
      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap" style={{ textAlign: 'center', maxWidth: '780px' }}>
          <motion.div {...fadeInUp}>
            <div className="section-eyebrow" style={{ margin: '0 auto' }}>Our Trainers</div>
            <h2 style={{ margin: '16px 0' }}>Learn from people who work with AI every day.</h2>
            <p style={{ color: 'var(--ink-soft)', lineHeight: '1.7' }}>
              Our trainers are practitioners first. Each one brings hands-on experience with the tools
              and workflows they teach, so the classroom reflects what is actually happening in the workplace.
            </p>
            <div style={{ marginTop: '28px' }}>
              <Link className="btn btn-dark" to="/team">Meet the team →</Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <h2>Not sure where to start?</h2>
          <p>Talk to our admissions team. We will help you understand which courses match your current goals, what to expect from each session, and how to get started.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn btn-dark btn-lg" to="/contact">Book a Free Call</Link>
            <Link className="btn btn-lg" to="/courses" style={{ background: 'var(--white)' }}>Browse Courses</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
