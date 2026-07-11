import { splitBullets, contactParts } from './templateUtils';

export default function ElegantSerif({ resume }) {
  const { personalInfo = {}, summary, experience = [], education = [], projects = [], certifications = [], skills = [], languages = [] } = resume;

  return (
    <div style={{ fontFamily: "'Fraunces', Georgia, serif", color: '#1a1f2b', fontSize: 11.5, lineHeight: 1.6, padding: '38px 46px' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 30, fontWeight: 600, margin: 0, letterSpacing: '0.01em' }}>{personalInfo.fullName || 'Your Name'}</h1>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10.5, marginTop: 10, color: '#5b6478', letterSpacing: '0.03em' }}>
          {contactParts(personalInfo).join('   ·   ')}
        </div>
      </div>

      {summary && (
        <p style={{ textAlign: 'center', fontStyle: 'italic', color: '#3a4257', maxWidth: 480, margin: '0 auto 26px', fontFamily: 'Inter, sans-serif', fontSize: 12 }}>
          {summary}
        </p>
      )}

      {experience.length > 0 && (
        <Section title="Experience">
          {experience.map((e, i) => (
            <div key={i} style={{ marginBottom: 15, fontFamily: 'Inter, sans-serif' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 700 }}>{e.role}, {e.company}</span>
                <span style={{ fontSize: 10.5, color: '#8992a6' }}>{e.startDate} – {e.current ? 'Present' : e.endDate}</span>
              </div>
              <Bullets text={e.description} />
            </div>
          ))}
        </Section>
      )}

      {projects.length > 0 && (
        <Section title="Projects">
          {projects.map((p, i) => (
            <div key={i} style={{ marginBottom: 13, fontFamily: 'Inter, sans-serif' }}>
              <div style={{ fontWeight: 700 }}>{p.name} <span style={{ fontWeight: 400, color: '#8992a6', fontSize: 10.5 }}>— {p.techStack}</span></div>
              {p.description && <p style={{ margin: '3px 0 0' }}>{p.description}</p>}
            </div>
          ))}
        </Section>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, fontFamily: 'Inter, sans-serif' }}>
        {education.length > 0 && (
          <Section title="Education">
            {education.map((ed, i) => (
              <div key={i} style={{ marginBottom: 10 }}>
                <div style={{ fontWeight: 700 }}>{ed.degree}</div>
                <div style={{ fontSize: 10.5, color: '#5b6478' }}>{ed.institution}, {ed.startDate}–{ed.endDate}</div>
              </div>
            ))}
          </Section>
        )}
        {skills.length > 0 && (
          <Section title="Skills"><p style={{ margin: 0 }}>{skills.join(', ')}</p></Section>
        )}
      </div>

      {certifications.length > 0 && (
        <Section title="Certifications">
          {certifications.map((c, i) => (
            <div key={i} style={{ fontFamily: 'Inter, sans-serif', marginBottom: 4 }}>{c.name} — {c.issuer} ({c.date})</div>
          ))}
        </Section>
      )}

      {languages.length > 0 && (
        <Section title="Languages"><p style={{ margin: 0, fontFamily: 'Inter, sans-serif' }}>{languages.join(', ')}</p></Section>
      )}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h2 style={{ fontSize: 13, textAlign: 'center', fontWeight: 600, marginBottom: 12, position: 'relative' }}>
        <span style={{ background: '#fff', padding: '0 12px', position: 'relative', zIndex: 1 }}>{title}</span>
        <div style={{ height: 1, background: '#e2e6ee', position: 'relative', top: -9, zIndex: 0 }} />
      </h2>
      {children}
    </div>
  );
}
function Bullets({ text }) {
  const bullets = splitBullets(text);
  if (bullets.length === 0) return null;
  return <ul style={{ margin: '4px 0 0', paddingLeft: 16 }}>{bullets.map((b, i) => <li key={i} style={{ marginBottom: 2 }}>{b}</li>)}</ul>;
}
