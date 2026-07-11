export default function PersonalInfoForm({ data, onChange }) {
  const set = (field, value) => onChange({ ...data, [field]: value });

  return (
    <div>
      <h3 style={{ fontSize: 15, marginBottom: 16 }}>Personal information</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
        <div className="input-group">
          <label className="input-label">Full name</label>
          <input className="input" value={data.fullName} onChange={(e) => set('fullName', e.target.value)} placeholder="Urooj Fatima" />
        </div>
        <div className="input-group">
          <label className="input-label">Email</label>
          <input className="input" type="email" value={data.email} onChange={(e) => set('email', e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="input-group">
          <label className="input-label">Phone</label>
          <input className="input" value={data.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+92 300 1234567" />
        </div>
        <div className="input-group">
          <label className="input-label">Location</label>
          <input className="input" value={data.location} onChange={(e) => set('location', e.target.value)} placeholder="Lahore, Pakistan" />
        </div>
        <div className="input-group">
          <label className="input-label">LinkedIn <span className="optional">(optional)</span></label>
          <input className="input" value={data.linkedin} onChange={(e) => set('linkedin', e.target.value)} placeholder="linkedin.com/in/username" />
        </div>
        <div className="input-group">
          <label className="input-label">GitHub <span className="optional">(optional)</span></label>
          <input className="input" value={data.github} onChange={(e) => set('github', e.target.value)} placeholder="github.com/username" />
        </div>
        <div className="input-group" style={{ gridColumn: '1 / -1' }}>
          <label className="input-label">Portfolio / website <span className="optional">(optional)</span></label>
          <input className="input" value={data.website} onChange={(e) => set('website', e.target.value)} placeholder="yourportfolio.com" />
        </div>
      </div>
    </div>
  );
}
