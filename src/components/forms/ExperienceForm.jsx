import { Plus, Trash2, GripVertical } from 'lucide-react';

const emptyExperience = { company: '', role: '', location: '', startDate: '', endDate: '', current: false, description: '' };

export default function ExperienceForm({ items, onChange }) {
  const update = (index, field, value) => {
    const next = [...items];
    next[index] = { ...next[index], [field]: value };
    onChange(next);
  };
  const add = () => onChange([...items, { ...emptyExperience }]);
  const remove = (index) => onChange(items.filter((_, i) => i !== index));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div>
          <h3 style={{ fontSize: 15 }}>Work experience</h3>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>Internships count too — add anything relevant.</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={add}><Plus size={14} /> Add</button>
      </div>

      {items.length === 0 && <EmptyHint text="No experience added yet." />}

      {items.map((exp, i) => (
        <div key={i} className="card" style={{ padding: 18, marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>
              <GripVertical size={13} /> ENTRY {i + 1}
            </span>
            <button className="btn btn-ghost btn-sm" onClick={() => remove(i)} style={{ color: 'var(--danger)', padding: '4px 8px' }}><Trash2 size={13} /></button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 14px' }}>
            <div className="input-group">
              <label className="input-label">Job title</label>
              <input className="input" value={exp.role} onChange={(e) => update(i, 'role', e.target.value)} placeholder="Frontend Developer Intern" />
            </div>
            <div className="input-group">
              <label className="input-label">Company</label>
              <input className="input" value={exp.company} onChange={(e) => update(i, 'company', e.target.value)} placeholder="Systems Limited" />
            </div>
            <div className="input-group">
              <label className="input-label">Location</label>
              <input className="input" value={exp.location} onChange={(e) => update(i, 'location', e.target.value)} placeholder="Lahore, Pakistan" />
            </div>
            <div className="input-group" style={{ display: 'flex', gap: 8 }}>
              <div style={{ flex: 1 }}>
                <label className="input-label">Start</label>
                <input className="input" value={exp.startDate} onChange={(e) => update(i, 'startDate', e.target.value)} placeholder="Jun 2025" />
              </div>
              <div style={{ flex: 1 }}>
                <label className="input-label">End</label>
                <input className="input" value={exp.endDate} disabled={exp.current} onChange={(e) => update(i, 'endDate', e.target.value)} placeholder="Aug 2025" />
              </div>
            </div>
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--text-muted)', margin: '4px 0 14px' }}>
            <input type="checkbox" checked={exp.current} onChange={(e) => update(i, 'current', e.target.checked)} />
            I currently work here
          </label>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">Description <span className="optional">(one bullet per line, use numbers where possible)</span></label>
            <textarea className="textarea" rows={4} value={exp.description} onChange={(e) => update(i, 'description', e.target.value)}
              placeholder={"Built a real-time order tracking feature using Socket.io, reducing customer support queries by 30%\nIntegrated Stripe payments handling 200+ test transactions"} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyHint({ text }) {
  return (
    <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-faint)', fontSize: 13, border: '1px dashed var(--line-strong)', borderRadius: 10, marginBottom: 14 }}>
      {text}
    </div>
  );
}
