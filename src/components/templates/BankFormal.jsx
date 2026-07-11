import { splitBullets, contactParts } from './templateUtils';

export default function BankFormal({ resume }) {
  const { personalInfo = {}, summary, experience = [], education = [], projects = [], certifications = [], skills = [], languages = [] } = resume;

  return (
    <div style={{ fontFamily: "'Times New Roman', Georgia, serif", color: '#1a1a1a', fontSize: 11.5, lineHeight: 1.5, padding: '34px 44px' }}>
      <div style={{ textAlign: 'center', borderBottom: '2px solid #1a1a1a', paddingBottom: 14, marginBottom: 18 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{personalInfo.fullName || 'Your Name'}</h1>
        <div style={{ fontSize: 10.5, marginTop: 8 }}>{contactParts(personalInfo).join('  |  ')}</div>
      </div>

      {summary && (
        <Section title="Objective">
          <p style={{ margin: 0 }}>{summary}</p>
        </Section>
      )}

      {education.length > 0 && (
        <Section title="Education">
          {education.map((ed, i) => (
            <div key={i} style={{ marginBottom: 8 }}>
              <Row left={<b>{ed.institution}</b>} right={`${ed.startDate} – ${ed.endDate}`} />
              <Row left={`${ed.degree}${ed.fieldOfStudy ? `, ${ed.fieldOfStudy}` : ''}`} right={ed.grade ? `CGPA: ${ed.grade}` : ''} />
            </div>
          ))}
        </Section>
      )}

      {experience.length > 0 && (
        <Section title="Professional Experience">
          {experience.map((e, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <Row left={<b>{e.company}</b>} right={`${e.startDate} – ${e.current ? 'Present' : e.endDate}`} />
              <Row left={<i>{e.role}</i>} right={e.location} />
              <Bullets text={e.description} />
            </div>
          ))}
        </Section>
      )}

      {projects.length > 0 && (
        <Section title="Academic / Personal Projects">
          {projects.map((p, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <Row left={<b>{p.name}</b>} right={p.techStack} />
              {p.description && <p style={{ margin: '3px 0 0' }}>{p.description}</p>}
            </div>
          ))}
        </Section>
      )}

      {skills.length > 0 && (
        <Section title="Core Competencies">
          <p style={{ margin: 0 }}>{skills.join('  •  ')}</p>
        </Section>
      )}

      {certifications.length > 0 && (
        <Section title="Certifications">
          {certifications.map((c, i) => <Row key={i} left={`${c.name}, ${c.issuer}`} right={c.date} />)}
        </Section>
      )}

      {languages.length > 0 && (
        <Section title="Languages"><p style={{ margin: 0 }}>{languages.join(', ')}</p></Section>
      )}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h2 style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.03em', marginBottom: 8, borderBottom: '1px solid #999', paddingBottom: 3 }}>{title}</h2>
      {children}
    </div>
  );
}
function Row({ left, right }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span>{left}</span>
      {right && <span style={{ fontSize: 10.5 }}>{right}</span>}
    </div>
  );
}
function Bullets({ text }) {
  const bullets = splitBullets(text);
  if (bullets.length === 0) return null;
  return <ul style={{ margin: '4px 0 0', paddingLeft: 18 }}>{bullets.map((b, i) => <li key={i} style={{ marginBottom: 2 }}>{b}</li>)}</ul>;
}
