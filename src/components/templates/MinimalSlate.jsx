import { splitBullets, contactParts } from './templateUtils';

export default function MinimalSlate({ resume }) {
  const { personalInfo = {}, summary, experience = [], education = [], projects = [], certifications = [], skills = [], languages = [] } = resume;

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', color: '#1a1f2b', fontSize: 11.5, lineHeight: 1.6, padding: '36px 42px' }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0, color: '#12213b' }}>{personalInfo.fullName || 'Your Name'}</h1>
      <div style={{ fontSize: 11, marginTop: 8, color: '#5b6478' }}>{contactParts(personalInfo).join('  ·  ')}</div>
      <div style={{ height: 1, background: '#e2e6ee', margin: '20px 0' }} />

      {summary && <p style={{ margin: '0 0 22px', color: '#3a4257' }}>{summary}</p>}

      {experience.length > 0 && (
        <Section title="Experience">
          {experience.map((e, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 600 }}>{e.role}</span>
                <span style={{ fontSize: 10.5, color: '#8992a6' }}>{e.startDate} – {e.current ? 'Present' : e.endDate}</span>
              </div>
              <div style={{ fontSize: 11, color: '#5b6478', marginBottom: 4 }}>{e.company}{e.location ? ` · ${e.location}` : ''}</div>
              <Bullets text={e.description} />
            </div>
          ))}
        </Section>
      )}

      {projects.length > 0 && (
        <Section title="Projects">
          {projects.map((p, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 600 }}>{p.name}</span>
                <span style={{ fontSize: 10.5, color: '#8992a6' }}>{p.techStack}</span>
              </div>
              {p.description && <p style={{ margin: '4px 0 0', color: '#3a4257' }}>{p.description}</p>}
            </div>
          ))}
        </Section>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: education.length && skills.length ? '1fr 1fr' : '1fr', gap: 30 }}>
        {education.length > 0 && (
          <Section title="Education">
            {education.map((ed, i) => (
              <div key={i} style={{ marginBottom: 10 }}>
                <div style={{ fontWeight: 600 }}>{ed.degree}</div>
                <div style={{ fontSize: 11, color: '#5b6478' }}>{ed.institution}</div>
                <div style={{ fontSize: 10.5, color: '#8992a6' }}>{ed.startDate} – {ed.endDate}{ed.grade ? ` · ${ed.grade}` : ''}</div>
              </div>
            ))}
          </Section>
        )}

        {skills.length > 0 && (
          <Section title="Skills">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {skills.map((s, i) => (
                <span key={i} style={{ background: '#f7f8fa', border: '1px solid #e2e6ee', borderRadius: 5, padding: '3px 9px', fontSize: 10.5 }}>{s}</span>
              ))}
            </div>
          </Section>
        )}
      </div>

      {certifications.length > 0 && (
        <Section title="Certifications">
          {certifications.map((c, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span>{c.name} — {c.issuer}</span>
              <span style={{ fontSize: 10.5, color: '#8992a6' }}>{c.date}</span>
            </div>
          ))}
        </Section>
      )}

      {languages.length > 0 && <Section title="Languages"><p style={{ margin: 0 }}>{languages.join(' · ')}</p></Section>}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <h2 style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#3557a6', marginBottom: 10, fontWeight: 700 }}>{title}</h2>
      {children}
    </div>
  );
}

function Bullets({ text }) {
  const bullets = splitBullets(text);
  if (bullets.length === 0) return null;
  return (
    <ul style={{ margin: '4px 0 0', paddingLeft: 16, color: '#3a4257' }}>
      {bullets.map((b, i) => <li key={i} style={{ marginBottom: 2 }}>{b}</li>)}
    </ul>
  );
}
