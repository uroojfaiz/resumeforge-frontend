import { splitBullets, contactParts } from './templateUtils';

export default function CompactMono({ resume }) {
  const { personalInfo = {}, summary, experience = [], education = [], projects = [], certifications = [], skills = [], languages = [] } = resume;

  return (
    <div style={{ fontFamily: "'IBM Plex Mono', monospace", color: '#1a1f2b', fontSize: 10.3, lineHeight: 1.55, padding: '30px 36px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '2px solid #12213b', paddingBottom: 10, marginBottom: 16 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>{personalInfo.fullName || 'Your Name'}</h1>
        <span style={{ fontSize: 9.5, color: '#5b6478' }}>{contactParts(personalInfo).join(' / ')}</span>
      </div>

      {summary && <div style={{ marginBottom: 16 }}><Label>SUMMARY</Label><p style={{ margin: '4px 0 0' }}>{summary}</p></div>}

      {experience.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <Label>EXPERIENCE</Label>
          {experience.map((e, i) => (
            <div key={i} style={{ marginTop: 8, marginBottom: 10 }}>
              <div>&gt; <b>{e.role}</b> @ {e.company} <span style={{ color: '#8992a6' }}>[{e.startDate}–{e.current ? 'now' : e.endDate}]</span></div>
              <Bullets text={e.description} />
            </div>
          ))}
        </div>
      )}

      {projects.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <Label>PROJECTS</Label>
          {projects.map((p, i) => (
            <div key={i} style={{ marginTop: 8, marginBottom: 8 }}>
              <div>&gt; <b>{p.name}</b> <span style={{ color: '#8992a6' }}>({p.techStack})</span></div>
              {p.description && <div style={{ paddingLeft: 14, marginTop: 2 }}>{p.description}</div>}
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {education.length > 0 && (
          <div>
            <Label>EDUCATION</Label>
            {education.map((ed, i) => (
              <div key={i} style={{ marginTop: 8 }}>
                <div><b>{ed.degree}</b></div>
                <div style={{ color: '#5b6478' }}>{ed.institution} [{ed.startDate}–{ed.endDate}]</div>
              </div>
            ))}
          </div>
        )}
        {skills.length > 0 && (
          <div>
            <Label>SKILLS</Label>
            <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {skills.map((s, i) => (
                <span key={i} style={{ background: '#f7f8fa', border: '1px solid #e2e6ee', padding: '2px 7px', borderRadius: 3 }}>{s}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {certifications.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <Label>CERTIFICATIONS</Label>
          {certifications.map((c, i) => (
            <div key={i} style={{ marginTop: 6 }}>&gt; {c.name} — {c.issuer} <span style={{ color: '#8992a6' }}>[{c.date}]</span></div>
          ))}
        </div>
      )}

      {languages.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <Label>LANGUAGES</Label>
          <div style={{ marginTop: 6 }}>{languages.join(' / ')}</div>
        </div>
      )}
    </div>
  );
}

function Label({ children }) {
  return <span style={{ fontSize: 10.5, fontWeight: 700, color: '#3557a6', letterSpacing: '0.06em' }}>{children}</span>;
}
function Bullets({ text }) {
  const bullets = splitBullets(text);
  if (bullets.length === 0) return null;
  return (
    <div style={{ paddingLeft: 14, marginTop: 3 }}>
      {bullets.map((b, i) => <div key={i} style={{ marginBottom: 1 }}>- {b}</div>)}
    </div>
  );
}
