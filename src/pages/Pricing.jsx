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

export default function Pricing() {
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link><span className="sep">/</span>
            <span>Pricing &amp; Schedule</span>
          </div>
          <span className="eyebrow" style={{ marginTop: '24px' }}>Plans · Schedule · Refunds</span>
          <motion.div {...fadeInUp}>
            <h1>Pay for what you need.<br />Show up for what's next.</h1>
            <p>Three plans. All GST inclusive. Re-attend any session free in the next 12 months. No hidden fees, no surprise upsells, no "limited-time mystery discount."</p>
          </motion.div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <motion.div className="pricing-grid" variants={staggerContainer} initial="initial" whileInView="whileInView">
            <motion.div className="price-card" variants={fadeInUp}>
              <div className="plan-name">Single Course</div>
              <div className="price"><span className="currency">₹</span>6,000</div>
              <div className="price-sub">Per course · Pick any one</div>
              <ul>
                <li>One course of your choice</li>
                <li>Live cohort access</li>
                <li>Recordings within 24 hours</li>
                <li>Per-course certificate</li>
                <li>Capstone review</li>
                <li>Discord community access</li>
                <li className="dim">Re-attend privilege</li>
                <li className="dim">Master credential</li>
                <li className="dim">Partner referrals</li>
              </ul>
              <Link className="btn btn-dark" to="/enroll?plan=single">Choose Single →</Link>
            </motion.div>

            <motion.div className="price-card featured" variants={fadeInUp}>
              <span className="popular-tag">★ Most Popular</span>
              <div className="plan-name">4-Pack</div>
              <div className="price"><span className="currency">₹</span>18,000</div>
              <div className="price-sub">Save ₹6,000 vs individual</div>
              <ul>
                <li>Any 4 courses of your choice</li>
                <li>Live cohort access</li>
                <li>Recordings within 24 hours</li>
                <li>Per-course certificates</li>
                <li>Capstone reviews</li>
                <li>Discord community access</li>
                <li>Re-attend privilege (12 mo)</li>
                <li className="dim">Master credential</li>
                <li className="dim">Partner referrals</li>
              </ul>
              <Link className="btn btn-primary" to="/enroll?plan=4-pack">Choose 4-Pack →</Link>
            </motion.div>

            <motion.div className="price-card" variants={fadeInUp}>
              <div className="plan-name">Full Bundle</div>
              <div className="price"><span className="currency">₹</span>33,000</div>
              <div className="price-sub">All 5 courses · Best value</div>
              <ul>
                <li>All 5 courses</li>
                <li>Live cohort access</li>
                <li>Recordings within 24 hours</li>
                <li>Per-course certificates</li>
                <li>Capstone reviews</li>
                <li>Discord community access</li>
                <li>Re-attend privilege (12 mo)</li>
                <li>Master credential</li>
                <li>Direct partner referrals</li>
              </ul>
              <Link className="btn btn-dark" to="/enroll?plan=full">Choose Full →</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section style={{ paddingTop: '0' }}>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">02 · Compare</div>
            <h2>Side-by-side, top to bottom.</h2>
          </motion.div>
          <div style={{ overflowX: 'auto', border: 'var(--border)', boxShadow: 'var(--shadow)' }}>
            <table style={{ width: '100%', minWidth: '720px', borderCollapse: 'collapse', background: 'var(--white)' }}>
              <thead>
                <tr style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
                  <th style={{ padding: '18px 20px', textAlign: 'left', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Feature</th>
                  <th style={{ padding: '18px 20px', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Single</th>
                  <th style={{ padding: '18px 20px', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', background: 'var(--accent)' }}>4-Pack ★</th>
                  <th style={{ padding: '18px 20px', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Full</th>
                </tr>
              </thead>
              <tbody style={{ fontSize: '14px' }}>
                <tr style={{ borderTop: 'var(--border)' }}><td style={{ padding: '16px 20px', fontWeight: '600' }}>Courses included</td><td style={{ padding: '16px 20px', textAlign: 'center' }}>1</td><td style={{ padding: '16px 20px', textAlign: 'center', background: 'var(--cream)', fontWeight: '700' }}>4</td><td style={{ padding: '16px 20px', textAlign: 'center', fontWeight: '700' }}>All 5</td></tr>
                <tr style={{ borderTop: 'var(--border)' }}><td style={{ padding: '16px 20px', fontWeight: '600' }}>Total price</td><td style={{ padding: '16px 20px', textAlign: 'center' }}>₹6,000</td><td style={{ padding: '16px 20px', textAlign: 'center', background: 'var(--cream)', fontWeight: '700' }}>₹18,000</td><td style={{ padding: '16px 20px', textAlign: 'center', fontWeight: '700' }}>₹33,000</td></tr>
                <tr style={{ borderTop: 'var(--border)' }}><td style={{ padding: '16px 20px', fontWeight: '600' }}>Effective per-course</td><td style={{ padding: '16px 20px', textAlign: 'center' }}>₹6,000</td><td style={{ padding: '16px 20px', textAlign: 'center', background: 'var(--cream)', fontWeight: '700', color: 'var(--green)' }}>₹4,500</td><td style={{ padding: '16px 20px', textAlign: 'center', fontWeight: '700', color: 'var(--green)' }}>₹6,600</td></tr>
                <tr style={{ borderTop: 'var(--border)' }}><td style={{ padding: '16px 20px', fontWeight: '600' }}>Live cohort sessions</td><td style={{ padding: '16px 20px', textAlign: 'center', color: 'var(--green)', fontWeight: '700' }}>✓</td><td style={{ padding: '16px 20px', textAlign: 'center', background: 'var(--cream)', color: 'var(--green)', fontWeight: '700' }}>✓</td><td style={{ padding: '16px 20px', textAlign: 'center', color: 'var(--green)', fontWeight: '700' }}>✓</td></tr>
                <tr style={{ borderTop: 'var(--border)' }}><td style={{ padding: '16px 20px', fontWeight: '600' }}>Capstone + review</td><td style={{ padding: '16px 20px', textAlign: 'center', color: 'var(--green)', fontWeight: '700' }}>✓</td><td style={{ padding: '16px 20px', textAlign: 'center', background: 'var(--cream)', color: 'var(--green)', fontWeight: '700' }}>✓</td><td style={{ padding: '16px 20px', textAlign: 'center', color: 'var(--green)', fontWeight: '700' }}>✓</td></tr>
                <tr style={{ borderTop: 'var(--border)' }}><td style={{ padding: '16px 20px', fontWeight: '600' }}>Discord community</td><td style={{ padding: '16px 20px', textAlign: 'center', color: 'var(--green)', fontWeight: '700' }}>✓</td><td style={{ padding: '16px 20px', textAlign: 'center', background: 'var(--cream)', color: 'var(--green)', fontWeight: '700' }}>✓</td><td style={{ padding: '16px 20px', textAlign: 'center', color: 'var(--green)', fontWeight: '700' }}>✓</td></tr>
                <tr style={{ borderTop: 'var(--border)' }}><td style={{ padding: '16px 20px', fontWeight: '600' }}>Re-attend (12 months)</td><td style={{ padding: '16px 20px', textAlign: 'center', color: 'var(--muted)' }}>—</td><td style={{ padding: '16px 20px', textAlign: 'center', background: 'var(--cream)', color: 'var(--green)', fontWeight: '700' }}>✓</td><td style={{ padding: '16px 20px', textAlign: 'center', color: 'var(--green)', fontWeight: '700' }}>✓</td></tr>
                <tr style={{ borderTop: 'var(--border)' }}><td style={{ padding: '16px 20px', fontWeight: '600' }}>Master credential</td><td style={{ padding: '16px 20px', textAlign: 'center', color: 'var(--muted)' }}>—</td><td style={{ padding: '16px 20px', textAlign: 'center', background: 'var(--cream)', color: 'var(--muted)' }}>—</td><td style={{ padding: '16px 20px', textAlign: 'center', color: 'var(--green)', fontWeight: '700' }}>✓</td></tr>
                <tr style={{ borderTop: 'var(--border)' }}><td style={{ padding: '16px 20px', fontWeight: '600' }}>Partner network referrals</td><td style={{ padding: '16px 20px', textAlign: 'center', color: 'var(--muted)' }}>—</td><td style={{ padding: '16px 20px', textAlign: 'center', background: 'var(--cream)', color: 'var(--muted)' }}>—</td><td style={{ padding: '16px 20px', textAlign: 'center', color: 'var(--green)', fontWeight: '700' }}>✓</td></tr>
                <tr style={{ borderTop: 'var(--border)' }}>
                  <td style={{ padding: '16px 20px' }}></td>
                  <td style={{ padding: '16px 20px' }}><Link className="btn btn-sm btn-dark" style={{ width: '100%' }} to="/enroll?plan=single">Choose →</Link></td>
                  <td style={{ padding: '16px 20px', background: 'var(--cream)' }}><Link className="btn btn-sm btn-primary" style={{ width: '100%' }} to="/enroll?plan=4-pack">Choose →</Link></td>
                  <td style={{ padding: '16px 20px' }}><Link className="btn btn-sm btn-dark" style={{ width: '100%' }} to="/enroll?plan=full">Choose →</Link></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--paper-dark)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <motion.div {...fadeInUp} className="sec-head">
            <div className="section-eyebrow">03 · Upcoming Cohorts</div>
            <h2>Pick the batch that fits your week.</h2>
            <p>Weekday-evening, weekend, or fast-track. All cohorts run live on Zoom with recordings within 24 hours.</p>
          </motion.div>
          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            <motion.div className="card" variants={fadeInUp} style={{ background: 'var(--cream)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span className="tag tag-dark">Cohort 04</span>
                <span className="tag" style={{ background: 'var(--green)', color: 'var(--white)', borderColor: 'var(--green)' }}>★ Featured</span>
              </div>
              <h3 style={{ marginBottom: '8px' }}>Weekday Evenings</h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', letterSpacing: '0.05em', color: 'var(--ink-soft)', marginBottom: '20px' }}>Mon–Fri · 7:30–9:00 PM IST</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>Mon, Jul 6 → Fri, Jul 24</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '24px' }}>Capstone review · Week of Aug 4</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'var(--white)', border: 'var(--border)' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--accent)', borderRadius: '50%' }}></div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.05em' }}>12 of 40 seats remaining</div>
              </div>
              <Link className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }} to="/enroll?batch=weekday">Enroll in this batch →</Link>
            </motion.div>

            <motion.div className="card" variants={fadeInUp}>
              <div style={{ marginBottom: '16px' }}>
                <span className="tag tag-blue">Cohort 04</span>
              </div>
              <h3 style={{ marginBottom: '8px' }}>Weekend Intensive</h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', letterSpacing: '0.05em', color: 'var(--ink-soft)', marginBottom: '20px' }}>Sat &amp; Sun · 10:00 AM–1:00 PM IST</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>Sat, Jul 11 → Sun, Aug 10</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '24px' }}>Capstone review · Week of Aug 18</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'var(--paper)', border: 'var(--border)' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--green)', borderRadius: '50%' }}></div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.05em' }}>28 of 40 seats remaining</div>
              </div>
              <Link className="btn btn-dark" style={{ width: '100%', marginTop: '16px' }} to="/enroll?batch=weekend">Enroll in this batch →</Link>
            </motion.div>

            <motion.div className="card" variants={fadeInUp}>
              <div style={{ marginBottom: '16px' }}>
                <span className="tag tag-yellow">Cohort 05</span>
              </div>
              <h3 style={{ marginBottom: '8px' }}>Fast-Track</h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', letterSpacing: '0.05em', color: 'var(--ink-soft)', marginBottom: '20px' }}>Mon–Fri · 11:00 AM–6:00 PM IST</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>Mon, Aug 24 → Fri, Sep 5</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '24px' }}>For full-time students &amp; freelancers</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'var(--paper)', border: 'var(--border)' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--green)', borderRadius: '50%' }}></div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.05em' }}>40 of 40 seats remaining</div>
              </div>
              <Link className="btn btn-dark" style={{ width: '100%', marginTop: '16px' }} to="/enroll?batch=fasttrack">Enroll in this batch →</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="refund-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 'clamp(32px, 5vw, 64px)' }}>
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow">04 · Refund Policy</div>
              <h2 style={{ margin: '16px 0' }}>The honest fine print.</h2>
              <p style={{ color: 'var(--ink-soft)' }}>We'd rather have happy alumni than guarded customers. If the course isn't working for you, we make it easy to walk away.</p>
            </motion.div>
            <motion.div {...fadeInUp} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', gap: '16px', padding: '22px', background: 'var(--white)', border: 'var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ width: '36px', height: '36px', background: 'var(--green)', color: 'var(--white)', display: 'grid', placeItems: 'center', flexShrink: '0', fontWeight: '700', border: 'var(--border)' }}>7d</div>
                <div><h4 style={{ marginBottom: '4px' }}>Full refund · 7 days</h4><p style={{ fontSize: '14px', color: 'var(--ink-soft)' }}>If you've attended fewer than 3 sessions, no questions asked. Money back within 5 business days.</p></div>
              </div>
              <div style={{ display: 'flex', gap: '16px', padding: '22px', background: 'var(--white)', border: 'var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ width: '36px', height: '36px', background: 'var(--blue)', color: 'var(--white)', display: 'grid', placeItems: 'center', flexShrink: '0', fontWeight: '700', border: 'var(--border)' }}>↻</div>
                <div><h4 style={{ marginBottom: '4px' }}>Partial credit after that</h4><p style={{ fontSize: '14px', color: 'var(--ink-soft)' }}>If life happens after Day 3, we'll transfer your seat to a future cohort or apply credit toward another course.</p></div>
              </div>
              <div style={{ display: 'flex', gap: '16px', padding: '22px', background: 'var(--white)', border: 'var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ width: '36px', height: '36px', background: 'var(--accent)', color: 'var(--white)', display: 'grid', placeItems: 'center', flexShrink: '0', fontWeight: '700', border: 'var(--border)' }}>∞</div>
                <div><h4 style={{ marginBottom: '4px' }}>Re-attend privilege</h4><p style={{ fontSize: '14px', color: 'var(--ink-soft)' }}>4-Pack and Full Bundle students can re-attend any session live within 12 months. Forever.</p></div>
              </div>
            </motion.div>
          </div>
          <style>{`@media (max-width: 880px) { .refund-grid { grid-template-columns: 1fr !important; } }`}</style>
        </div>
      </section>

      <section style={{ background: 'var(--ink)', color: 'var(--paper)', borderTop: 'var(--border)', borderBottom: 'var(--border)' }}>
        <div className="wrap">
          <div className="corp-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 64px)', alignItems: 'center' }}>
            <motion.div {...fadeInUp}>
              <div className="section-eyebrow" style={{ background: 'var(--accent)', color: 'var(--white)' }}>05 · For Teams</div>
              <h2 style={{ margin: '16px 0', color: 'var(--paper)' }}>Upskill your whole team.</h2>
              <p style={{ color: 'rgba(247,243,233,0.85)' }}>Custom cohorts for organizations of 10+. We tailor the curriculum to your domain, add private capstone reviews, and run sessions in your timezone. Volume pricing from ₹3,500 per seat.</p>
            </motion.div>
            <motion.div {...fadeInUp} style={{ background: 'var(--paper)', color: 'var(--ink)', padding: '32px', border: 'var(--border)', boxShadow: 'var(--shadow-lg)' }}>
              <h4 style={{ marginBottom: '16px' }}>Get a custom quote</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px', fontSize: '14px' }}>
                <li>✓ &nbsp;Private cohort for your team</li>
                <li>✓ &nbsp;Domain-tailored curriculum</li>
                <li>✓ &nbsp;Volume pricing from ₹3,500 / seat</li>
                <li>✓ &nbsp;Quarterly progress reporting</li>
              </ul>
              <a className="btn btn-primary" style={{ width: '100%' }} href="mailto:teams@aiskillacademy.ai?subject=Custom%20Cohort%20Inquiry">teams@aiskillacademy.ai →</a>
            </motion.div>
          </div>
          <style>{`@media (max-width: 880px) { .corp-grid { grid-template-columns: 1fr !important; } }`}</style>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <h2>Pick a plan. Pick a batch.</h2>
          <p>Enrollment closes 9 days before each cohort starts.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn btn-dark btn-lg" to="/enroll">Enroll Now</Link>
            <Link className="btn btn-lg" to="/courses" style={{ background: 'var(--white)' }}>Browse Courses</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
