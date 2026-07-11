import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { UploadCloud, FileText, Loader2, CheckCircle2, ArrowRight } from 'lucide-react';
import api from '../utils/api';

export default function UploadResume() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [creating, setCreating] = useState(false);
  const inputRef = useRef(null);

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f) {
      setFile(f);
      setResult(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) {
      setFile(f);
      setResult(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return toast.error('Choose a file first');
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      if (jobDescription.trim().length >= 20) formData.append('jobDescription', jobDescription);

      const { data } = await api.post('/upload/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(data);
      toast.success('Resume parsed successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not parse this file. Try a different one.');
    } finally {
      setUploading(false);
    }
  };

  const handleCreateResume = async () => {
    setCreating(true);
    try {
      const { data } = await api.post('/resumes', {
        title: `${result.structuredData.personalInfo?.fullName || 'Imported'} Resume`,
        ...result.structuredData,
      });
      toast.success('Resume created — you can now edit and polish it');
      navigate(`/builder/${data.resume._id}`);
    } catch (err) {
      toast.error('Could not create resume from parsed data');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="container" style={{ padding: '44px 24px 80px', maxWidth: 760 }}>
      <span className="eyebrow">Upload & convert</span>
      <h1 style={{ fontSize: 28, marginTop: 8, marginBottom: 6 }}>Already have a resume?</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 14.5, marginBottom: 32 }}>
        Upload your existing PDF or Word resume — we'll extract everything into an editable profile, and optionally give you an instant ATS score.
      </p>

      {!result && (
        <div className="card" style={{ padding: 28 }}>
          <div
            onClick={() => inputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            style={{
              border: '2px dashed var(--line-strong)', borderRadius: 12, padding: '40px 20px',
              textAlign: 'center', cursor: 'pointer', marginBottom: 20,
              background: file ? 'var(--paper)' : 'transparent',
            }}
          >
            <input ref={inputRef} type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} style={{ display: 'none' }} />
            {file ? (
              <>
                <FileText size={32} color="var(--slate)" style={{ marginBottom: 10 }} />
                <div style={{ fontWeight: 600, fontSize: 14 }}>{file.name}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-faint)', marginTop: 4 }}>{(file.size / 1024).toFixed(0)} KB — click to change</div>
              </>
            ) : (
              <>
                <UploadCloud size={32} color="var(--text-faint)" style={{ marginBottom: 10 }} />
                <div style={{ fontWeight: 600, fontSize: 14 }}>Click to upload or drag and drop</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-faint)', marginTop: 4 }}>PDF, DOC, or DOCX — up to 8MB</div>
              </>
            )}
          </div>

          <div className="input-group">
            <label className="input-label">Job description <span className="optional">(optional — for an instant ATS preview)</span></label>
            <textarea className="textarea" rows={4} value={jobDescription} onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste a job description to see how your uploaded resume matches, right after parsing." />
          </div>

          <button className="btn btn-primary btn-block" onClick={handleUpload} disabled={uploading || !file} style={{ padding: 13 }}>
            {uploading ? <Loader2 size={15} className="rf-spin3" /> : <UploadCloud size={15} />} {uploading ? 'Parsing your resume…' : 'Upload & parse'}
          </button>
        </div>
      )}

      {result && (
        <div className="card" style={{ padding: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <CheckCircle2 size={18} color="var(--success)" />
            <h3 style={{ fontSize: 16 }}>Parsed successfully</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
            <InfoRow label="Name" value={result.structuredData.personalInfo?.fullName} />
            <InfoRow label="Email" value={result.structuredData.personalInfo?.email} />
            <InfoRow label="Experience entries" value={result.structuredData.experience?.length ?? 0} />
            <InfoRow label="Education entries" value={result.structuredData.education?.length ?? 0} />
            <InfoRow label="Projects found" value={result.structuredData.projects?.length ?? 0} />
            <InfoRow label="Skills found" value={result.structuredData.skills?.length ?? 0} />
          </div>

          {result.atsPreview && (
            <div style={{ padding: 16, background: 'var(--paper)', borderRadius: 10, border: '1px solid var(--line)', marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Instant ATS preview: {result.atsPreview.score}% match</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>You can run a full check with AI suggestions from the ATS Checker page after import.</div>
            </div>
          )}

          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-outline" onClick={() => { setResult(null); setFile(null); }}>Upload a different file</button>
            <button className="btn btn-primary" onClick={handleCreateResume} disabled={creating}>
              {creating ? 'Creating…' : 'Create editable resume'} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
      <style>{`.rf-spin3 { animation: rf-spin3 0.8s linear infinite; } @keyframes rf-spin3 { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 11.5, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 600 }}>{value || '—'}</div>
    </div>
  );
}
