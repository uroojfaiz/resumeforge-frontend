export default function SummaryForm({ value, onChange }) {
  return (
    <div>
      <h3 style={{ fontSize: 15, marginBottom: 6 }}>Professional summary</h3>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>
        2–3 sentences on who you are and what you bring. This is the first thing recruiters read.
      </p>
      <div className="input-group" style={{ marginBottom: 0 }}>
        <textarea
          className="textarea"
          rows={5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="IT student with hands-on MERN stack experience building full-stack applications including authentication, real-time features, and payment integrations. Seeking a software engineering role to apply strong problem-solving and clean-code practices."
        />
        <span className="input-hint">{value.length} characters</span>
      </div>
    </div>
  );
}
