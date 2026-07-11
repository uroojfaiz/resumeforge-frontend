import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Plus, FileText, Copy, Trash2, Pencil, UploadCloud, Clock } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import PageLoader from '../components/common/PageLoader';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  const fetchResumes = async () => {
    try {
      const { data } = await api.get('/resumes');
      setResumes(data.resumes);
    } catch (err) {
      toast.error('Could not load your resumes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleCreate = async () => {
    setCreating(true);
    try {
      const { data } = await api.post('/resumes', {
        title: 'Untitled Resume',
        personalInfo: { fullName: user?.name || '', email: user?.email || '' },
      });
      navigate(`/builder/${data.resume._id}`);
    } catch (err) {
      toast.error('Could not create a new resume');
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This can't be undone.`)) return;
    try {
      await api.delete(`/resumes/${id}`);
      setResumes((prev) => prev.filter((r) => r._id !== id));
      toast.success('Resume deleted');
    } catch (err) {
      toast.error('Could not delete resume');
    }
  };

  const handleDuplicate = async (id) => {
    try {
      const { data } = await api.post(`/resumes/${id}/duplicate`);
      setResumes((prev) => [data.resume, ...prev]);
      toast.success('Resume duplicated');
    } catch (err) {
      toast.error('Could not duplicate resume');
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div className="container" style={{ padding: '48px 24px 80px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 36 }}>
        <div>
          <span className="eyebrow">Your workspace</span>
          <h1 style={{ fontSize: 30, marginTop: 8 }}>
            {user?.name ? `Welcome back, ${user.name.split(' ')[0]}` : 'Your resumes'}
          </h1>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/upload" className="btn btn-outline">
            <UploadCloud size={16} /> Upload existing resume
          </Link>
          <button className="btn btn-primary" onClick={handleCreate} disabled={creating}>
            <Plus size={16} /> {creating ? 'Creating…' : 'New resume'}
          </button>
        </div>
      </div>

      {resumes.length === 0 ? (
        <EmptyState onCreate={handleCreate} creating={creating} />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 20 }}>
          {resumes.map((resume) => (
            <ResumeCard
              key={resume._id}
              resume={resume}
              onOpen={() => navigate(`/builder/${resume._id}`)}
              onDelete={() => handleDelete(resume._id, resume.title)}
              onDuplicate={() => handleDuplicate(resume._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ResumeCard({ resume, onOpen, onDelete, onDuplicate }) {
  const score = resume.lastAtsScore;
  const scoreBadge = score === null || score === undefined ? null :
    score >= 75 ? 'badge-success' : score >= 45 ? 'badge-warning' : 'badge-danger';

  return (
    <div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column' }}>
      <div
        onClick={onOpen}
        style={{
          height: 140, borderRadius: 10, background: 'var(--paper)', border: '1px solid var(--line)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, cursor: 'pointer',
          position: 'relative', overflow: 'hidden',
        }}
      >
        <FileText size={30} color="var(--line-strong)" />
        {scoreBadge && (
          <span className={`badge ${scoreBadge}`} style={{ position: 'absolute', top: 10, right: 10 }}>
            ATS {score}%
          </span>
        )}
      </div>

      <h3 style={{ fontSize: 16, marginBottom: 4, cursor: 'pointer' }} onClick={onOpen}>{resume.title || 'Untitled Resume'}</h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text-faint)', marginBottom: 16 }}>
        <Clock size={12} /> Updated {new Date(resume.updatedAt).toLocaleDateString()}
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
        <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={onOpen}>
          <Pencil size={13} /> Edit
        </button>
        <button className="btn btn-ghost btn-sm" onClick={onDuplicate} title="Duplicate">
          <Copy size={14} />
        </button>
        <button className="btn btn-ghost btn-sm" onClick={onDelete} title="Delete" style={{ color: 'var(--danger)' }}>
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}

function EmptyState({ onCreate, creating }) {
  return (
    <div className="card" style={{ padding: '64px 24px', textAlign: 'center' }}>
      <div style={{
        width: 56, height: 56, borderRadius: 14, background: 'var(--paper)', border: '1px solid var(--line)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px',
      }}>
        <FileText size={26} color="var(--slate)" />
      </div>
      <h2 style={{ fontSize: 20, marginBottom: 8 }}>No resumes yet</h2>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 24 }}>Build your first resume from scratch, or upload an existing one to get started faster.</p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
        <button className="btn btn-primary" onClick={onCreate} disabled={creating}>
          <Plus size={16} /> {creating ? 'Creating…' : 'Start from scratch'}
        </button>
        <Link to="/upload" className="btn btn-outline">
          <UploadCloud size={16} /> Upload resume
        </Link>
      </div>
    </div>
  );
}
