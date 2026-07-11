import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { ScanSearch, Sparkles, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import api from '../utils/api';
import PageLoader from '../components/common/PageLoader';

export default function ATSChecker() {
  const [resumes, setResumes] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [basicResult, setBasicResult] = useState(null);
  const [aiResult, setAiResult] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/resumes');
        setResumes(data.resumes);
        if (data.resumes.length > 0) setSelectedId(data.resumes[0]._id);
      } catch (err) {
        toast.error('Could not load resumes');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const runBasicCheck = async () => {
    if (!selectedId) return toast.error('Select a resume first');
    if (jobDescription.trim().length < 20) return toast.error('Paste a fuller job description (at least a few sentences)');

    setChecking(true);
    setBasicResult(null);
    setAiResult(null);
    try {
      const { data } = await api.post('/ats/check', { resumeId: selectedId, jobDescription });
      setBasicResult(data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not run ATS check');
    } finally {
      setChecking(false);
    }
  };

  const runAiReview = async () => {
    setAiLoading(true);
    try {
      const { data } = await api.post('/ats/ai-review', { resumeId: selectedId, jobDescription, basicScore: basicResult?.score });
      setAiResult(data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'AI review failed');
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div className="container" style={{ padding: '44px 24px 80px', maxWidth: 880 }}>
      <span className="eyebrow">ATS Checker</span>
      <h1 style={{ fontSize: 28, marginTop: 8, marginBottom: 6 }}>Will your resume pass the scan?</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 14.5, marginBottom: 32 }}>
        Pick a resume, paste a job description, and get an instant keyword match score — then request a deeper AI-written review.
      </p>

      {resumes.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)' }}>You don't have any resumes yet. Build one first, then come back to check it against a job description.</p>
        </div>
      ) : (
        <>
          <div className="card" style={{ padding: 24, marginBottom: 24 }}>
            <div className="input-group">
              <label className="input-label">Resume to check</label>
              <select className="select" value={selectedId} onChange={(e) => { setSelectedId(e.target.value); setBasicResult(null); setAiResult(null); }}>
                {resumes.map((r) => <option key={r._id} value={r._id}>{r.title}</option>)}
              </select>
            </div>
            <div className="input-group" style={{ marginBottom: 8 }}>
              <label className="input-label">Job description</label>
              <textarea
                className="textarea"
                rows={8}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the full job posting here — responsibilities, requirements, everything."
              />
            </div>
            <button className="btn btn-primary" onClick={runBasicCheck} disabled={checking}>
              {checking ? <Loader2 size={15} className="rf-spin2" /> : <ScanSearch size={15} />} {checking ? 'Scanning…' : 'Check ATS match'}
            </button>
          </div>

          {basicResult && (
            <div className="card" style={{ padding: 28, marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
                <ScoreRing score={basicResult.score} />
                <div>
                  <h3 style={{ fontSize: 18, marginBottom: 4 }}>{scoreLabel(basicResult.score)}</h3>
                  <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                    Matched {basicResult.matchedKeywords.length} of {basicResult.totalKeywordsAnalyzed} key terms from the job description.
                  </p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
                <div>
                  <h4 style={{ fontSize: 13, marginBottom: 10, color: 'var(--success)' }}>Matched keywords</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {basicResult.matchedKeywords.slice(0, 15).map((k) => <span key={k} className="badge badge-success">{k}</span>)}
                    {basicResult.matchedKeywords.length === 0 && <span style={{ fontSize: 12.5, color: 'var(--text-faint)' }}>None yet</span>}
                  </div>
                </div>
                <div>
                  <h4 style={{ fontSize: 13, marginBottom: 10, color: 'var(--danger)' }}>Missing keywords</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {basicResult.missingKeywords.slice(0, 15).map((k) => <span key={k} className="badge badge-danger">{k}</span>)}
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <h4 style={{ fontSize: 13, marginBottom: 10 }}>Format checks</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <CheckRow label="Has a strong summary" ok={basicResult.formatChecks.hasSummary} />
                  <CheckRow label="Complete contact info" ok={basicResult.formatChecks.hasContactInfo} />
                  <CheckRow label="Skills section present" ok={basicResult.formatChecks.hasSkillsSection} />
                  <CheckRow label="Quantified achievements" ok={basicResult.formatChecks.hasQuantifiedExperience} />
                </div>
              </div>

              {!aiResult && (
                <button className="btn btn-brass" onClick={runAiReview} disabled={aiLoading}>
                  {aiLoading ? <Loader2 size={15} className="rf-spin2" /> : <Sparkles size={15} />} {aiLoading ? 'Analyzing…' : 'Get AI-powered review'}
                </button>
              )}
            </div>
          )}

          {aiResult && (
            <div className="card" style={{ padding: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <Sparkles size={16} color="var(--brass)" />
                <h3 style={{ fontSize: 16 }}>AI review</h3>
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>{aiResult.overallFeedback}</p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                <ListBlock title="Strengths" items={aiResult.strengths} color="var(--success)" />
                <ListBlock title="Weaknesses" items={aiResult.weaknesses} color="var(--danger)" />
              </div>

              <ListBlock title="Suggestions to improve" items={aiResult.suggestions} color="var(--slate)" />

              {aiResult.missingSkillsToAdd?.length > 0 && (
                <div style={{ marginTop: 20 }}>
                  <h4 style={{ fontSize: 13, marginBottom: 10 }}>Consider adding these skills</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {aiResult.missingSkillsToAdd.map((s) => <span key={s} className="badge badge-warning">{s}</span>)}
                  </div>
                </div>
              )}

              {aiResult.improvedSummary && (
                <div style={{ marginTop: 20, padding: 16, background: 'var(--paper)', borderRadius: 10, border: '1px solid var(--line)' }}>
                  <h4 style={{ fontSize: 13, marginBottom: 8 }}>Suggested summary rewrite</h4>
                  <p style={{ fontSize: 13.5, color: 'var(--text-muted)', fontStyle: 'italic' }}>{aiResult.improvedSummary}</p>
                </div>
              )}
            </div>
          )}
        </>
      )}
      <style>{`.rf-spin2 { animation: rf-spin2 0.8s linear infinite; } @keyframes rf-spin2 { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function scoreLabel(score) {
  if (score >= 75) return 'Strong match';
  if (score >= 45) return 'Moderate match';
  return 'Needs work';
}

function ScoreRing({ score }) {
  const color = score >= 75 ? 'var(--success)' : score >= 45 ? 'var(--warning)' : 'var(--danger)';
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div style={{ position: 'relative', width: 96, height: 96, flexShrink: 0 }}>
      <svg width="96" height="96" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="48" cy="48" r={radius} stroke="var(--line)" strokeWidth="8" fill="none" />
        <circle cx="48" cy="48" r={radius} stroke={color} strokeWidth="8" fill="none" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 700, color: 'var(--ink)' }}>{score}%</span>
      </div>
    </div>
  );
}

function CheckRow({ label, ok }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13 }}>
      {ok ? <CheckCircle2 size={15} color="var(--success)" /> : <XCircle size={15} color="var(--danger)" />}
      <span style={{ color: ok ? 'var(--text)' : 'var(--text-muted)' }}>{label}</span>
    </div>
  );
}

function ListBlock({ title, items, color }) {
  if (!items || items.length === 0) return null;
  return (
    <div>
      <h4 style={{ fontSize: 13, marginBottom: 10, color }}>{title}</h4>
      <ul style={{ paddingLeft: 18, fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7 }}>
        {items.map((it, i) => <li key={i}>{it}</li>)}
      </ul>
    </div>
  );
}
