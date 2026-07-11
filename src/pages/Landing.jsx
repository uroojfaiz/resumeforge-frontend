import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { ScanSearch, LayoutTemplate, UploadCloud, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Landing() {
  const { user, loading } = useAuth();
  if (!loading && user) return <Navigate to="/dashboard" replace />;

  return (
    <div>
      {/* HERO */}
      <section style={{ borderBottom: '1px solid var(--line)', overflow: 'hidden', position: 'relative' }}>
        <div className="container rf-hero-grid" style={{ padding: '96px 24px 80px', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 56, alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Built for job applications that get opened</span>
            <h1 style={{ fontSize: 'clamp(38px, 5vw, 58px)', marginTop: 14, letterSpacing: '-0.01em' }}>
              A resume that survives the <span style={{ color: 'var(--brass)', fontStyle: 'italic' }}>scan</span>,<br />
              then wins the read.
            </h1>
            <p style={{ marginTop: 20, fontSize: 17, color: 'var(--text-muted)', maxWidth: 480 }}>
              Build a polished, ATS-optimized resume in minutes — check its match score against any job description,
              fix what's missing, and export a clean PDF. No design skills required.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-primary" style={{ padding: '14px 26px', fontSize: 15 }}>
                Build my resume <ArrowRight size={16} />
              </Link>
              <Link to="/login" className="btn btn-outline" style={{ padding: '14px 26px', fontSize: 15 }}>
                I already have an account
              </Link>
            </div>
            <div style={{ display: 'flex', gap: 22, marginTop: 36, flexWrap: 'wrap' }}>
              {['5+ templates', 'AI-powered ATS review', 'One-click PDF export'].map((t) => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13.5, color: 'var(--text-muted)' }}>
                  <CheckCircle2 size={15} color="var(--success)" /> {t}
                </div>
              ))}
            </div>
          </div>

          {/* Signature element: ATS scan-meter card */}
          <div style={{ position: 'relative' }}>
            <div className="card" style={{ padding: 28, transform: 'rotate(-1.5deg)', maxWidth: 380, marginLeft: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <span className="eyebrow">ATS Match Score</span>
                <ScanSearch size={16} color="var(--slate)" />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <ScoreRing score={87} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>Matched keywords</div>
                  {['React.js', 'REST APIs', 'Git', 'MongoDB'].map((k) => (
                    <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, marginBottom: 5 }}>
                      <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--success)' }} />
                      {k}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--line)', fontSize: 12.5, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>
                Scanned against: "Frontend Developer — Systems Limited"
              </div>
            </div>
            <div className="card" style={{
              position: 'absolute', bottom: -26, left: -10, padding: '14px 18px',
              transform: 'rotate(2deg)', background: 'var(--ink)', color: '#fff', maxWidth: 220,
            }}>
              <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--brass-light)', marginBottom: 4 }}>AI SUGGESTION</div>
              <div style={{ fontSize: 12.5, lineHeight: 1.5 }}>Add "CI/CD" and quantify your project impact for a stronger match.</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container" style={{ padding: '84px 24px' }}>
        <span className="eyebrow">Everything in one place</span>
        <h2 style={{ fontSize: 32, marginTop: 10, marginBottom: 44, maxWidth: 560 }}>What a resume builder should actually do</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 20 }}>
          <FeatureCard icon={LayoutTemplate} title="5+ professional templates" desc="Switch layouts instantly without losing your content. Every template is built to stay ATS-parseable." />
          <FeatureCard icon={ScanSearch} title="Keyword + AI ATS review" desc="Paste any job description to get an instant match score, then a deeper AI-written critique of gaps and fixes." />
          <FeatureCard icon={UploadCloud} title="Upload & convert" desc="Already have a resume? Upload the PDF or DOCX and we'll turn it into an editable profile automatically." />
          <FeatureCard icon={ShieldCheck} title="Secure by design" desc="Sign in with Google or email. Your resumes are private, versioned, and yours to export any time." />
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--ink)', padding: '64px 24px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#fff', fontSize: 30 }}>Ready to build a resume worth reading?</h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', marginTop: 10, marginBottom: 26 }}>Free to start. No credit card needed.</p>
          <Link to="/register" className="btn btn-brass" style={{ padding: '14px 30px', fontSize: 15 }}>
            Create your resume <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <style>{`
        @media (max-width: 860px) {
          .rf-hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <div className="card" style={{ padding: 24 }}>
      <div style={{
        width: 38, height: 38, borderRadius: 9, background: 'var(--paper)', border: '1px solid var(--line)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16,
      }}>
        <Icon size={18} color="var(--slate)" />
      </div>
      <h3 style={{ fontSize: 16.5, marginBottom: 8 }}>{title}</h3>
      <p style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

function ScoreRing({ score }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div style={{ position: 'relative', width: 84, height: 84 }}>
      <svg width="84" height="84" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="42" cy="42" r={radius} stroke="var(--line)" strokeWidth="7" fill="none" />
        <circle
          cx="42" cy="42" r={radius} stroke="var(--success)" strokeWidth="7" fill="none"
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column',
      }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 600, color: 'var(--ink)' }}>{score}</span>
      </div>
    </div>
  );
}
