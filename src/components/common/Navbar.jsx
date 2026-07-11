import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { FileText, LayoutDashboard, ScanSearch, UserCircle, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname.startsWith(path);

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/ats-checker', label: 'ATS Checker', icon: ScanSearch },
    { path: '/profile', label: 'Profile', icon: UserCircle },
  ];

  return (
    <header style={{
      borderBottom: '1px solid var(--line)',
      background: 'rgba(247,248,250,0.92)',
      backdropFilter: 'blur(8px)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        <Link to={user ? '/dashboard' : '/'} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8, background: 'var(--ink)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <FileText size={17} color="#fff" strokeWidth={2.2} />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 19, color: 'var(--ink)' }}>
            ResumeForge
          </span>
        </Link>

        {user ? (
          <>
            <nav className="rf-nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {navLinks.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '8px 14px', borderRadius: 8,
                    fontSize: 14, fontWeight: 500,
                    color: isActive(path) ? 'var(--ink)' : 'var(--text-muted)',
                    background: isActive(path) ? 'var(--line)' : 'transparent',
                  }}
                >
                  <Icon size={16} /> {label}
                </Link>
              ))}
              <div style={{ width: 1, height: 22, background: 'var(--line)', margin: '0 8px' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
                ) : (
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%', background: 'var(--slate)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
                    fontSize: 13, fontWeight: 700,
                  }}>
                    {user.name?.[0]?.toUpperCase()}
                  </div>
                )}
                <button className="btn btn-ghost btn-sm" onClick={handleLogout} title="Log out">
                  <LogOut size={15} />
                </button>
              </div>
            </nav>
            <button className="rf-nav-mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', background: 'none', border: 'none' }}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </>
        ) : (
          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/login" className="btn btn-ghost btn-sm">Log in</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Get started</Link>
          </div>
        )}
      </div>

      {user && menuOpen && (
        <div className="rf-nav-mobile-menu" style={{ borderTop: '1px solid var(--line)', padding: '10px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {navLinks.map(({ path, label, icon: Icon }) => (
            <Link key={path} to={path} onClick={() => setMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 8px', fontSize: 14, fontWeight: 500 }}>
              <Icon size={16} /> {label}
            </Link>
          ))}
          <button className="btn btn-outline btn-sm" style={{ marginTop: 8 }} onClick={handleLogout}>
            <LogOut size={15} /> Log out
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 800px) {
          .rf-nav-desktop { display: none !important; }
          .rf-nav-mobile-toggle { display: block !important; }
        }
      `}</style>
    </header>
  );
}
