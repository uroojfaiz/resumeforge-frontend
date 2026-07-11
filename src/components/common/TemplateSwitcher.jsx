import { Check } from 'lucide-react';
import { TEMPLATES } from '../templates/templateMeta';

export default function TemplateSwitcher({ selected, onSelect }) {
  return (
    <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4 }}>
      {TEMPLATES.map((t) => {
        const active = t.id === selected;
        return (
          <button
            key={t.id}
            onClick={() => onSelect(t.id)}
            title={t.description}
            style={{
              flexShrink: 0,
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '9px 14px',
              borderRadius: 8,
              border: `1.5px solid ${active ? 'var(--slate)' : 'var(--line-strong)'}`,
              background: active ? 'rgba(53,87,166,0.07)' : '#fff',
              color: active ? 'var(--slate)' : 'var(--text-muted)',
              fontSize: 13, fontWeight: 600,
              whiteSpace: 'nowrap',
            }}
          >
            {active && <Check size={13} />}
            {t.name}
          </button>
        );
      })}
    </div>
  );
}
