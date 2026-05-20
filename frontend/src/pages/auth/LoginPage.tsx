import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth.api';
import { useAuthStore } from '../../store/auth.store';
import { getApiErrorMessage } from '../../utils/apiError';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authApi.login(phone, password);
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
        <h2 style={styles.subtitle}>Tizimga kirish</h2>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Telefon raqam</label>
            <input
              type="tel"
              placeholder="+998901234567"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Parol</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={styles.input}
              required
            />
          </div>
          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Yuklanmoqda...' : 'Kirish'}
          </button>
        </form>

        <p style={styles.footer}>
          Akkaunt yo'qmi? <Link to="/register" style={styles.link}>Ro'yxatdan o'ting</Link>
        </p>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: { minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { background: '#16213e', border: '1px solid #0f3460', borderRadius: 16, padding: 40, width: '100%', maxWidth: 420 },
  title: { textAlign: 'center', color: '#e94560', fontSize: 28, fontWeight: 800, margin: '0 0 8px' },
  subtitle: { textAlign: 'center', color: '#aaa', fontSize: 18, fontWeight: 400, margin: '0 0 28px' },
  error: { background: 'rgba(233,69,96,0.15)', border: '1px solid #e94560', color: '#e94560', padding: '10px 16px', borderRadius: 8, marginBottom: 20, fontSize: 14 },
  form: { display: 'flex', flexDirection: 'column', gap: 20 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { color: '#aaa', fontSize: 14 },
  input: { padding: '12px 16px', borderRadius: 8, border: '1px solid #0f3460', background: '#1a1a2e', color: '#fff', fontSize: 15, outline: 'none' },
  btn: { padding: '14px', background: '#e94560', color: '#fff', border: 'none', borderRadius: 8, fontSize: 16, fontWeight: 700, cursor: 'pointer', marginTop: 4 },
  footer: { textAlign: 'center', color: '#888', marginTop: 24, fontSize: 14 },
  link: { color: '#e94560', textDecoration: 'none' },
};
