import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, textAlign: 'center', padding: 24 }}>
      <span className="eyebrow">404</span>
      <h1 style={{ fontSize: 26 }}>Page not found</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 10 }}>Back home</Link>
    </div>
  );
}
