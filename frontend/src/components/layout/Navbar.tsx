import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/auth.store';
import { UserRole } from '../../types';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>🔧 UstaTop</Link>

        <div style={styles.links}>
          <Link to="/masters" style={styles.link}>Ustalar</Link>
          {isAuthenticated ? (
            <>
              {user?.role === UserRole.MASTER ? (
                <Link to="/master/dashboard" style={styles.link}>Mening panelim</Link>
              ) : (
                <Link to="/orders" style={styles.link}>Buyurtmalarim</Link>
              )}
              <Link to="/profile" style={styles.link}>
                👤 {user?.firstName}
              </Link>
              <button onClick={handleLogout} style={styles.btn}>Chiqish</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>Kirish</Link>
              <Link to="/register" style={{ ...styles.link, ...styles.btnPrimary }}>
                Ro'yxatdan o'tish
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles: Record<string, React.CSSProperties> = {
  nav: { background: '#1a1a2e', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 8px rgba(0,0,0,0.3)' },
  container: { maxWidth: 1200, width: '100%', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  logo: { color: '#e94560', textDecoration: 'none', fontSize: 22, fontWeight: 700, letterSpacing: -0.5 },
  links: { display: 'flex', alignItems: 'center', gap: 24 },
  link: { color: '#ccc', textDecoration: 'none', fontSize: 15, transition: 'color 0.2s' },
  btn: { background: 'none', border: '1px solid #e94560', color: '#e94560', padding: '6px 16px', borderRadius: 6, cursor: 'pointer', fontSize: 14 },
  btnPrimary: { background: '#e94560', color: '#fff', padding: '6px 16px', borderRadius: 6 },
};
