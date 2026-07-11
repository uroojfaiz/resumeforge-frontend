import { Plus, Trash2, GripVertical } from 'lucide-react';
import { EmptyHint } from './ExperienceForm';

const emptyEducation = { institution: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '', grade: '' };

export default function EducationForm({ items, onChange }) {
  const update = (index, field, value) => {
    const next = [...items];
    next[index] = { ...next[index], [field]: value };
    onChange(next);
  };
  const add = () => onChange([...items, { ...emptyEducation }]);
  const remove = (index) => onChange(items.filter((_, i) => i !== index));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <h3 style={{ fontSize: 15 }}>Education</h3>
        <button className="btn btn-outline btn-sm" onClick={add}><Plus size={14} /> Add</button>
      </div>

      {items.length === 0 && <EmptyHint text="No education added yet." />}

      {items.map((ed, i) => (
        <div key={i} className="card" style={{ padding: 18, marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>
              <GripVertical size={13} /> ENTRY {i + 1}
            </span>
            <button className="btn btn-ghost btn-sm" onClick={() => remove(i)} style={{ color: 'var(--danger)', padding: '4px 8px' }}><Trash2 size={13} /></button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 14px' }}>
            <div className="input-group" style={{ gridColumn: '1 / -1' }}>
              <label className="input-label">Institution</label>
              <input className="input" value={ed.institution} onChange={(e) => update(i, 'institution', e.target.value)} placeholder="University of Punjab" />
            </div>
            <div className="input-group">
              <label className="input-label">Degree</label>
              <input className="input" value={ed.degree} onChange={(e) => update(i, 'degree', e.target.value)} placeholder="BS Information Technology" />
            </div>
            <div className="input-group">
              <label className="input-label">Field of study <span className="optional">(optional)</span></label>
              <input className="input" value={ed.fieldOfStudy} onChange={(e) => update(i, 'fieldOfStudy', e.target.value)} placeholder="Software Engineering" />
            </div>
            <div className="input-group">
              <label className="input-label">Start</label>
              <input className="input" value={ed.startDate} onChange={(e) => update(i, 'startDate', e.target.value)} placeholder="2023" />
            </div>
            <div className="input-group">
              <label className="input-label">End (or expected)</label>
              <input className="input" value={ed.endDate} onChange={(e) => update(i, 'endDate', e.target.value)} placeholder="2027" />
            </div>
            <div className="input-group" style={{ gridColumn: '1 / -1' }}>
              <label className="input-label">Grade / CGPA <span className="optional">(optional)</span></label>
              <input className="input" value={ed.grade} onChange={(e) => update(i, 'grade', e.target.value)} placeholder="3.4 / 4.0" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
