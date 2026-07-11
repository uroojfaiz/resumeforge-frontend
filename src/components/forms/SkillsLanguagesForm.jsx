import { useState } from 'react';
import { X } from 'lucide-react';

function TagInput({ label, hint, placeholder, items, onChange }) {
  const [value, setValue] = useState('');

  const addTag = () => {
    const v = value.trim();
    if (v && !items.includes(v)) {
      onChange([...items, v]);
    }
    setValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag();
    }
  };

  const removeTag = (tag) => onChange(items.filter((t) => t !== tag));

  return (
    <div>
      <h3 style={{ fontSize: 15, marginBottom: 4 }}>{label}</h3>
      {hint && <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>{hint}</p>}
      <div className="input-group">
        <input
          className="input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={addTag}
          placeholder={placeholder}
        />
        <span className="input-hint">Press Enter or comma to add</span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {items.map((tag) => (
          <span key={tag} style={{
            display: 'flex', alignItems: 'center', gap: 6, padding: '6px 10px 6px 12px',
            background: 'var(--line)', borderRadius: 999, fontSize: 13, color: 'var(--text)',
          }}>
            {tag}
            <button onClick={() => removeTag(tag)} style={{ background: 'none', border: 'none', display: 'flex', color: 'var(--text-faint)' }}>
              <X size={13} />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function SkillsLanguagesForm({ skills, languages, onSkillsChange, onLanguagesChange }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
      <TagInput
        label="Skills"
        hint="Add technical and soft skills — these are what ATS systems scan for most."
        placeholder="React.js, Node.js, MongoDB, Git..."
        items={skills}
        onChange={onSkillsChange}
      />
      <TagInput
        label="Languages"
        hint="Optional — languages you can work in."
        placeholder="English, Urdu..."
        items={languages}
        onChange={onLanguagesChange}
      />
    </div>
  );
}
