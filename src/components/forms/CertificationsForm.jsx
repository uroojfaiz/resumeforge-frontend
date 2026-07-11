import { Plus, Trash2, GripVertical } from 'lucide-react';
import { EmptyHint } from './ExperienceForm';

const emptyCert = { name: '', issuer: '', date: '', link: '' };

export default function CertificationsForm({ items, onChange }) {
  const update = (index, field, value) => {
    const next = [...items];
    next[index] = { ...next[index], [field]: value };
    onChange(next);
  };
  const add = () => onChange([...items, { ...emptyCert }]);
  const remove = (index) => onChange(items.filter((_, i) => i !== index));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <h3 style={{ fontSize: 15 }}>Certifications</h3>
        <button className="btn btn-outline btn-sm" onClick={add}><Plus size={14} /> Add</button>
      </div>

      {items.length === 0 && <EmptyHint text="No certifications added yet." />}

      {items.map((c, i) => (
        <div key={i} className="card" style={{ padding: 18, marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>
              <GripVertical size={13} /> CERT {i + 1}
            </span>
            <button className="btn btn-ghost btn-sm" onClick={() => remove(i)} style={{ color: 'var(--danger)', padding: '4px 8px' }}><Trash2 size={13} /></button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 14px' }}>
            <div className="input-group">
              <label className="input-label">Certificate name</label>
              <input className="input" value={c.name} onChange={(e) => update(i, 'name', e.target.value)} placeholder="Meta Front-End Developer" />
            </div>
            <div className="input-group">
              <label className="input-label">Issuer</label>
              <input className="input" value={c.issuer} onChange={(e) => update(i, 'issuer', e.target.value)} placeholder="Coursera" />
            </div>
            <div className="input-group">
              <label className="input-label">Date</label>
              <input className="input" value={c.date} onChange={(e) => update(i, 'date', e.target.value)} placeholder="March 2026" />
            </div>
            <div className="input-group">
              <label className="input-label">Link <span className="optional">(optional)</span></label>
              <input className="input" value={c.link} onChange={(e) => update(i, 'link', e.target.value)} placeholder="credential URL" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
