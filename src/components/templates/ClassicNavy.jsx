import { splitBullets, contactParts } from './templateUtils';

const NAVY = '#12213b';

export default function ClassicNavy({ resume }) {
  const { personalInfo = {}, summary, experience = [], education = [], projects = [], certifications = [], skills = [], languages = [] } = resume;

  return (
    <div style={{ fontFamily: 'Georgia, serif', color: '#1a1f2b', fontSize: 11.5, lineHeight: 1.5 }}>
      <div style={{ background: NAVY, color: '#fff', padding: '28px 40px' }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0, letterSpacing: '0.01em' }}>{personalInfo.fullName || 'Your Name'}</h1>
        <div style={{ fontSize: 11, marginTop: 8, opacity: 0.85 }}>{contactParts(personalInfo).join('   |   ')}</div>
      </div>

      <div style={{ padding: '26px 40px' }}>
        {summary && <Section title="Summary"><p style={{ margin: 0 }}>{summary}</p></Section>}

        {experience.length > 0 && (
          <Section title="Experience">
            {experience.map((e, i) => (
              <div key={i} style={{ marginBottom: 14 }}>
                <Row left={<b>{e.role}</b>} right={`${e.startDate} — ${e.current ? 'Present' : e.endDate}`} />
                <Row left={<i>{e.company}{e.location ? `, ${e.location}` : ''}</i>} />
                <Bullets text={e.description} />
              </div>
            ))}
          </Section>
        )}

        {projects.length > 0 && (
          <Section title="Projects">
            {projects.map((p, i) => (
              <div key={i} style={{ marginBottom: 14 }}>
                <Row left={<b>{p.name}</b>} right={p.techStack} />
                {p.description && <p style={{ margin: '3px 0 0' }}>{p.description}</p>}
                {p.link && <div style={{ fontSize: 10, color: '#3557a6' }}>{p.link}</div>}
              </div>
            ))}
          </Section>
        )}

        {education.length > 0 && (
          <Section title="Education">
            {education.map((ed, i) => (
              <div key={i} style={{ marginBottom: 10 }}>
                <Row left={<b>{ed.degree}{ed.fieldOfStudy ? `, ${ed.fieldOfStudy}` : ''}</b>} right={`${ed.startDate} — ${ed.endDate}`} />
                <Row left={ed.institution} right={ed.grade} />
              </div>
            ))}
          </Section>
        )}

        {skills.length > 0 && (
          <Section title="Skills"><p style={{ margin: 0 }}>{skills.join(' • ')}</p></Section>
        )}

        {certifications.length > 0 && (
          <Section title="Certifications">
            {certifications.map((c, i) => (
              <Row key={i} left={`${c.name} — ${c.issuer}`} right={c.date} />
            ))}
          </Section>
        )}

        {languages.length > 0 && (
          <Section title="Languages"><p style={{ margin: 0 }}>{languages.join(' • ')}</p></Section>
        )}
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <h2 style={{ fontSize: 12.5, color: NAVY, textTransform: 'uppercase', letterSpacing: '0.08em', borderBottom: `1.5px solid ${NAVY}`, paddingBottom: 4, marginBottom: 10 }}>{title}</h2>
      {children}
    </div>
  );
}

function Row({ left, right }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
      <span>{left}</span>
      {right && <span style={{ color: '#5b6478', fontSize: 10.5 }}>{right}</span>}
    </div>
  );
}

function Bullets({ text }) {
  const bullets = splitBullets(text);
  if (bullets.length === 0) return null;
  return (
    <ul style={{ margin: '5px 0 0', paddingLeft: 16 }}>
      {bullets.map((b, i) => <li key={i} style={{ marginBottom: 2 }}>{b}</li>)}
    </ul>
  );
}
