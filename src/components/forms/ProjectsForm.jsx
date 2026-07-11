import { Plus, Trash2, GripVertical } from 'lucide-react';
import { EmptyHint } from './ExperienceForm';

const emptyProject = { name: '', description: '', techStack: '', link: '' };

export default function ProjectsForm({ items, onChange }) {
  const update = (index, field, value) => {
    const next = [...items];
    next[index] = { ...next[index], [field]: value };
    onChange(next);
  };
  const add = () => onChange([...items, { ...emptyProject }]);
  const remove = (index) => onChange(items.filter((_, i) => i !== index));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div>
          <h3 style={{ fontSize: 15 }}>Projects</h3>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>Your portfolio projects — this is often what gets you hired.</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={add}><Plus size={14} /> Add</button>
      </div>

      {items.length === 0 && <EmptyHint text="No projects added yet." />}

      {items.map((p, i) => (
        <div key={i} className="card" style={{ padding: 18, marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>
              <GripVertical size={13} /> PROJECT {i + 1}
            </span>
            <button className="btn btn-ghost btn-sm" onClick={() => remove(i)} style={{ color: 'var(--danger)', padding: '4px 8px' }}><Trash2 size={13} /></button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 14px' }}>
            <div className="input-group">
              <label className="input-label">Project name</label>
              <input className="input" value={p.name} onChange={(e) => update(i, 'name', e.target.value)} placeholder="ResumeForge" />
            </div>
            <div className="input-group">
              <label className="input-label">Tech stack</label>
              <input className="input" value={p.techStack} onChange={(e) => update(i, 'techStack', e.target.value)} placeholder="React, Node.js, MongoDB" />
            </div>
            <div className="input-group" style={{ gridColumn: '1 / -1' }}>
              <label className="input-label">Link <span className="optional">(optional)</span></label>
              <input className="input" value={p.link} onChange={(e) => update(i, 'link', e.target.value)} placeholder="github.com/username/project" />
            </div>
            <div className="input-group" style={{ gridColumn: '1 / -1', marginBottom: 0 }}>
              <label className="input-label">Description</label>
              <textarea className="textarea" rows={3} value={p.description} onChange={(e) => update(i, 'description', e.target.value)}
                placeholder="Built a full-stack resume builder with JWT + Google auth, AI-powered ATS scoring, and PDF export used by 50+ testers." />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
