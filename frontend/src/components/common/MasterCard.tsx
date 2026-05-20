import { Link } from 'react-router-dom';
import type { Master } from '../../types';

interface Props {
  master: Master;
}

export default function MasterCard({ master }: Props) {
  const fullName = `${master.user?.firstName || ''} ${master.user?.lastName || ''}`.trim();

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.avatar}>
          {master.user?.avatarUrl
            ? <img src={master.user.avatarUrl} alt={fullName} style={styles.avatarImg} />
            : <span style={styles.avatarLetter}>{fullName[0] || '?'}</span>
          }
        </div>
        <div>
          <h3 style={styles.name}>{fullName}</h3>
          <p style={styles.category}>{master.category?.icon} {master.category?.name}</p>
        </div>
        {master.isVerified && <span style={styles.badge}>✅</span>}
      </div>

      <div style={styles.stats}>
        <span style={styles.stat}>⭐ {Number(master.rating).toFixed(1)}</span>
        <span style={styles.stat}>📝 {master.totalReviews} sharh</span>
        <span style={styles.stat}>✅ {master.totalOrders} buyurtma</span>
      </div>

      <div style={styles.info}>
        {master.city && <span>📍 {master.city}</span>}
        {master.experienceYears > 0 && <span>🛠️ {master.experienceYears} yil</span>}
        {master.hourlyRate > 0 && <span>💰 {master.hourlyRate.toLocaleString()} so'm/soat</span>}
      </div>

      {master.bio && <p style={styles.bio}>{master.bio.slice(0, 100)}{master.bio.length > 100 ? '...' : ''}</p>}

      <Link to={`/masters/${master.id}`} style={styles.link}>
        Batafsil ko'rish →
      </Link>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: { background: '#16213e', border: '1px solid #0f3460', borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', gap: 12, transition: 'transform 0.2s, box-shadow 0.2s' },
  header: { display: 'flex', alignItems: 'center', gap: 12, position: 'relative' },
  avatar: { width: 52, height: 52, borderRadius: '50%', overflow: 'hidden', background: '#0f3460', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  avatarImg: { width: '100%', height: '100%', objectFit: 'cover' },
  avatarLetter: { fontSize: 22, color: '#e94560', fontWeight: 700 },
  name: { margin: 0, fontSize: 16, fontWeight: 600, color: '#fff' },
  category: { margin: 0, fontSize: 13, color: '#888', marginTop: 2 },
  badge: { marginLeft: 'auto', fontSize: 18 },
  stats: { display: 'flex', gap: 12, flexWrap: 'wrap' },
  stat: { fontSize: 13, color: '#aaa', background: '#0f3460', padding: '3px 10px', borderRadius: 20 },
  info: { display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 13, color: '#888' },
  bio: { fontSize: 13, color: '#aaa', margin: 0, lineHeight: 1.5 },
  link: { display: 'inline-block', marginTop: 4, color: '#e94560', textDecoration: 'none', fontSize: 14, fontWeight: 500 },
};
