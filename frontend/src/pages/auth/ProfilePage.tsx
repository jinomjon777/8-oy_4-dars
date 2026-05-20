import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth.api';
import { useAuthStore } from '../../store/auth.store';

export default function ProfilePage() {
  const { user, isAuthenticated, logout, updateUser } = useAuthStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', city: '' });
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login'); return; }
    if (user) setForm({ firstName: user.firstName, lastName: user.lastName, email: user.email || '', city: user.city || '' });
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(''); setErr(''); setSaving(true);
    try {
      const res = await authApi.updateProfile(form);
      updateUser((res.data as any).user);
      setMsg('✅ Profil yangilandi!');
    } catch (e: any) {
      setErr(e.response?.data?.message || 'Xatolik');
    }
    setSaving(false);
  };

  const handleLogout = () => { logout(); navigate('/'); };

  if (!user) return null;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.avatarWrap}>
          <div style={styles.avatar}>
            <span style={styles.avatarLetter}>{user.firstName?.[0] || '?'}</span>
          </div>
          <h2 style={styles.name}>{user.firstName} {user.lastName}</h2>
          <span style={styles.roleBadge}>{user.role === 'master' ? '👷 Usta' : '👤 Mijoz'}</span>
        </div>

        {msg && <div style={styles.success}>{msg}</div>}
        {err && <div style={styles.error}>{err}</div>}

        <form onSubmit={handleSave} style={styles.form}>
          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Ism</label>
              <input value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} style={styles.input} />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Familiya</label>
              <input value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} style={styles.input} />
            </div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Telefon (o'zgartirib bo'lmaydi)</label>
            <input value={user.phone} disabled style={{ ...styles.input, opacity: 0.5 }} />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} style={styles.input} placeholder="email@example.com" />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Shahar</label>
            <input value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} style={styles.input} placeholder="Toshkent" />
          </div>
          <button type="submit" disabled={saving} style={styles.saveBtn}>
            {saving ? 'Saqlanmoqda...' : '💾 Saqlash'}
          </button>
        </form>

        <div style={styles.divider} />

        <button onClick={handleLogout} style={styles.logoutBtn}>🚪 Chiqish</button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { background: '#16213e', border: '1px solid #0f3460', borderRadius: 16, padding: 40, width: '100%', maxWidth: 500 },
  avatarWrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, marginBottom: 32 },
  avatar: { width: 80, height: 80, borderRadius: '50%', background: '#0f3460', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  avatarLetter: { fontSize: 36, color: '#e94560', fontWeight: 700 },
  name: { color: '#fff', margin: 0, fontSize: 22, fontWeight: 700 },
  roleBadge: { background: '#0f3460', color: '#aaa', padding: '4px 14px', borderRadius: 20, fontSize: 13 },
  success: { background: 'rgba(34,197,94,0.15)', border: '1px solid #22c55e', color: '#22c55e', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontSize: 14 },
  error: { background: 'rgba(233,69,96,0.15)', border: '1px solid #e94560', color: '#e94560', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontSize: 14 },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { color: '#888', fontSize: 13 },
  input: { padding: '11px 14px', borderRadius: 8, border: '1px solid #0f3460', background: '#1a1a2e', color: '#fff', fontSize: 14, outline: 'none' },
  saveBtn: { padding: '13px', background: '#e94560', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 15, fontWeight: 700, marginTop: 4 },
  divider: { borderTop: '1px solid #0f3460', margin: '28px 0' },
  logoutBtn: { width: '100%', padding: '13px', background: 'none', border: '1px solid #333', color: '#888', borderRadius: 8, cursor: 'pointer', fontSize: 14 },
};
