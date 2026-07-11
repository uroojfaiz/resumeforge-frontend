import { useState, useRef } from 'react';
import toast from 'react-hot-toast';
import { Camera, Loader2 } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    headline: user?.headline || '',
    phone: user?.phone || '',
    location: user?.location || '',
  });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const fileRef = useRef(null);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const { data } = await api.put('/auth/profile', form);
      updateUser(data.user);
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    setSavingPassword(true);
    try {
      await api.put('/auth/change-password', pwForm);
      toast.success('Password updated');
      setPwForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update password');
    } finally {
      setSavingPassword(false);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const { data } = await api.post('/upload/avatar', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      await api.put('/auth/profile', { avatar: data.url });
      updateUser({ avatar: data.url });
      toast.success('Profile picture updated');
    } catch (err) {
      toast.error('Could not upload image');
    } finally {
      setUploadingAvatar(false);
    }
  };

  return (
    <div className="container" style={{ padding: '44px 24px 80px', maxWidth: 640 }}>
      <span className="eyebrow">Account</span>
      <h1 style={{ fontSize: 28, marginTop: 8, marginBottom: 32 }}>Your profile</h1>

      <div className="card" style={{ padding: 28, marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 24 }}>
          <div style={{ position: 'relative' }}>
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} style={{ width: 68, height: 68, borderRadius: '50%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: 68, height: 68, borderRadius: '50%', background: 'var(--slate)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 24, fontWeight: 700 }}>
                {user?.name?.[0]?.toUpperCase()}
              </div>
            )}
            <button
              onClick={() => fileRef.current?.click()}
              style={{
                position: 'absolute', bottom: -2, right: -2, width: 26, height: 26, borderRadius: '50%',
                background: 'var(--ink)', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
              disabled={uploadingAvatar}
            >
              {uploadingAvatar ? <Loader2 size={12} color="#fff" className="rf-spin4" /> : <Camera size={12} color="#fff" />}
            </button>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatarUpload} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 17 }}>{user?.name}</div>
            <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{user?.email}</div>
            <span className="badge badge-neutral" style={{ marginTop: 6 }}>{user?.authProvider === 'google' ? 'Google account' : 'Email account'}</span>
          </div>
        </div>

        <form onSubmit={handleProfileSave}>
          <div className="input-group">
            <label className="input-label">Full name</label>
            <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="input-group">
            <label className="input-label">Headline <span className="optional">(optional)</span></label>
            <input className="input" value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} placeholder="IT Student | MERN Stack Developer" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 14px' }}>
            <div className="input-group">
              <label className="input-label">Phone</label>
              <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="input-group">
              <label className="input-label">Location</label>
              <input className="input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={savingProfile}>{savingProfile ? 'Saving…' : 'Save changes'}</button>
        </form>
      </div>

      {user?.authProvider !== 'google' && (
        <div className="card" style={{ padding: 28 }}>
          <h3 style={{ fontSize: 16, marginBottom: 16 }}>Change password</h3>
          <form onSubmit={handlePasswordSave}>
            <div className="input-group">
              <label className="input-label">Current password</label>
              <input className="input" type="password" value={pwForm.currentPassword} onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })} />
            </div>
            <div className="input-group">
              <label className="input-label">New password</label>
              <input className="input" type="password" value={pwForm.newPassword} onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })} placeholder="At least 6 characters" />
            </div>
            <button className="btn btn-outline" type="submit" disabled={savingPassword}>{savingPassword ? 'Updating…' : 'Update password'}</button>
          </form>
        </div>
      )}
      <style>{`.rf-spin4 { animation: rf-spin4 0.8s linear infinite; } @keyframes rf-spin4 { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
