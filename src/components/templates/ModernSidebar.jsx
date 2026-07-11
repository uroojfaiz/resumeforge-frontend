import { splitBullets } from './templateUtils';

const NAVY = '#12213b';
const BRASS = '#b8862f';

export default function ModernSidebar({ resume }) {
  const { personalInfo = {}, summary, experience = [], education = [], projects = [], certifications = [], skills = [], languages = [] } = resume;

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, display: 'grid', gridTemplateColumns: '190px 1fr', minHeight: 600 }}>
      {/* Sidebar */}
      <div style={{ background: NAVY, color: '#fff', padding: '30px 20px' }}>
        <h1 style={{ fontSize: 19, fontWeight: 700, marginBottom: 4, lineHeight: 1.2 }}>{personalInfo.fullName || 'Your Name'}</h1>
        <div style={{ height: 2, width: 28, background: BRASS, margin: '10px 0 18px' }} />

        <SideSection title="Contact">
          {personalInfo.email && <SideLine>{personalInfo.email}</SideLine>}
          {personalInfo.phone && <SideLine>{personalInfo.phone}</SideLine>}
          {personalInfo.location && <SideLine>{personalInfo.location}</SideLine>}
          {personalInfo.linkedin && <SideLine>{personalInfo.linkedin}</SideLine>}
          {personalInfo.github && <SideLine>{personalInfo.github}</SideLine>}
          {personalInfo.website && <SideLine>{personalInfo.website}</SideLine>}
        </SideSection>

        {skills.length > 0 && (
          <SideSection title="Skills">
            {skills.map((s, i) => <SideLine key={i}>{s}</SideLine>)}
          </SideSection>
        )}

        {languages.length > 0 && (
          <SideSection title="Languages">
            {languages.map((l, i) => <SideLine key={i}>{l}</SideLine>)}
          </SideSection>
        )}

        {education.length > 0 && (
          <SideSection title="Education">
            {education.map((ed, i) => (
              <div key={i} style={{ marginBottom: 10 }}>
                <SideLine bold>{ed.degree}</SideLine>
                <SideLine>{ed.institution}</SideLine>
                <SideLine muted>{ed.startDate} – {ed.endDate}</SideLine>
              </div>
            ))}
          </SideSection>
        )}
      </div>

      {/* Main */}
      <div style={{ padding: '30px 28px', color: '#1a1f2b' }}>
        {summary && (
          <div style={{ marginBottom: 20 }}>
            <MainHeading>Profile</MainHeading>
            <p style={{ margin: 0, lineHeight: 1.6 }}>{summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <MainHeading>Experience</MainHeading>
            {experience.map((e, i) => (
              <div key={i} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 700 }}>{e.role}</span>
                  <span style={{ fontSize: 10, color: '#8992a6' }}>{e.startDate} – {e.current ? 'Present' : e.endDate}</span>
                </div>
                <div style={{ fontSize: 10.5, color: BRASS, marginBottom: 4, fontWeight: 600 }}>{e.company}</div>
                <Bullets text={e.description} />
              </div>
            ))}
          </div>
        )}

        {projects.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <MainHeading>Projects</MainHeading>
            {projects.map((p, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 700 }}>{p.name}</span>
                  <span style={{ fontSize: 10, color: '#8992a6' }}>{p.techStack}</span>
                </div>
                {p.description && <p style={{ margin: '3px 0 0', lineHeight: 1.5 }}>{p.description}</p>}
              </div>
            ))}
          </div>
        )}

        {certifications.length > 0 && (
          <div>
            <MainHeading>Certifications</MainHeading>
            {certifications.map((c, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span>{c.name} — {c.issuer}</span>
                <span style={{ fontSize: 10, color: '#8992a6' }}>{c.date}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SideSection({ title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#d9ac5c', marginBottom: 8, fontWeight: 700 }}>{title}</div>
      {children}
    </div>
  );
}
function SideLine({ children, bold, muted }) {
  return <div style={{ fontSize: 10.5, marginBottom: 4, opacity: muted ? 0.6 : 0.92, fontWeight: bold ? 700 : 400, lineHeight: 1.4 }}>{children}</div>;
}
function MainHeading({ children }) {
  return <h2 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', color: NAVY, marginBottom: 10, fontWeight: 700, borderBottom: '2px solid #e2e6ee', paddingBottom: 4 }}>{children}</h2>;
}
function Bullets({ text }) {
  const bullets = splitBullets(text);
  if (bullets.length === 0) return null;
  return <ul style={{ margin: '4px 0 0', paddingLeft: 16 }}>{bullets.map((b, i) => <li key={i} style={{ marginBottom: 2, lineHeight: 1.5 }}>{b}</li>)}</ul>;
}
