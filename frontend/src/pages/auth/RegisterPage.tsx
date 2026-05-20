import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth.api';
import { useAuthStore } from '../../store/auth.store';
import { UserRole } from '../../types';
import { getApiErrorMessage } from '../../utils/apiError';

export default function RegisterPage() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', email: '',
    password: '', city: '', role: UserRole.CLIENT,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { email, ...data } = form;
      const payload = {
        ...data,
        ...(email.trim() ? { email: email.trim() } : {}),
      };
      const res = await authApi.register(payload);
      const { token, user } = res.data as any;
      setAuth(user, token);
      navigate('/');
    } catch (err: any) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.title}>🔧 UstaTop</h1>
        <h2 style={styles.subtitle}>Ro'yxatdan o'tish</h2>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Ism</label>
              <input placeholder="Akbar" value={form.firstName} onChange={set('firstName')} style={styles.input} required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Familiya</label>
              <input placeholder="Toshmatov" value={form.lastName} onChange={set('lastName')} style={styles.input} required />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Telefon raqam</label>
            <input type="tel" placeholder="+998901234567" value={form.phone} onChange={set('phone')} style={styles.input} required />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Email (ixtiyoriy)</label>
            <input type="email" placeholder="email@example.com" value={form.email} onChange={set('email')} style={styles.input} />
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Shahar</label>
              <input placeholder="Toshkent" value={form.city} onChange={set('city')} style={styles.input} />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Rol</label>
              <select value={form.role} onChange={set('role')} style={styles.input}>
                <option value={UserRole.CLIENT}>Mijoz</option>
                <option value={UserRole.MASTER}>Usta</option>
              </select>
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Parol</label>
            <input type="password" placeholder="Kamida 6 belgi" value={form.password} onChange={set('password')} style={styles.input} required />
          </div>

          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Yuklanmoqda...' : "Ro'yxatdan o'tish"}
          </button>
        </form>

        <p style={styles.footer}>
          Akkaunt bormi? <Link to="/login" style={styles.link}>Kirish</Link>
        </p>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: { minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { background: '#16213e', border: '1px solid #0f3460', borderRadius: 16, padding: 40, width: '100%', maxWidth: 500 },
  title: { textAlign: 'center', color: '#e94560', fontSize: 28, fontWeight: 800, margin: '0 0 8px' },
  subtitle: { textAlign: 'center', color: '#aaa', fontSize: 18, fontWeight: 400, margin: '0 0 28px' },
  error: { background: 'rgba(233,69,96,0.15)', border: '1px solid #e94560', color: '#e94560', padding: '10px 16px', borderRadius: 8, marginBottom: 20, fontSize: 14 },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { color: '#aaa', fontSize: 13 },
  input: { padding: '11px 14px', borderRadius: 8, border: '1px solid #0f3460', background: '#1a1a2e', color: '#fff', fontSize: 14, outline: 'none' },
  btn: { padding: '14px', background: '#e94560', color: '#fff', border: 'none', borderRadius: 8, fontSize: 16, fontWeight: 700, cursor: 'pointer', marginTop: 4 },
  footer: { textAlign: 'center', color: '#888', marginTop: 20, fontSize: 14 },
  link: { color: '#e94560', textDecoration: 'none' },
};
