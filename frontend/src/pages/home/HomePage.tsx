import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { categoriesApi } from '../../api/categories.api';
import type { Category } from '../../types';

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    categoriesApi.getAll().then(res => {
      const data = res.data as any;
      setCategories(data.categories || []);
    }).catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <h1 style={styles.heroTitle}>Professional Usta Toping</h1>
          <p style={styles.heroSub}>Elektrik, santexnik, duradgor va boshqa ustalarni tez toping</p>
          <div style={styles.searchBar}>
            <input
              placeholder="Qanday xizmat kerak?"
              style={styles.searchInput}
              onKeyDown={(e) => e.key === 'Enter' && navigate('/masters')}
            />
            <button style={styles.searchBtn} onClick={() => navigate('/masters')}>
              🔍 Qidirish
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={styles.statsSection}>
        {[
          { icon: '👷', label: 'Ustalar', value: '500+' },
          { icon: '✅', label: 'Buyurtmalar', value: '2000+' },
          { icon: '⭐', label: "O'rtacha reyting", value: '4.8' },
          { icon: '🏙️', label: 'Shaharlar', value: '12+' },
        ].map((s) => (
          <div key={s.label} style={styles.statBox}>
            <span style={styles.statIcon}>{s.icon}</span>
            <span style={styles.statValue}>{s.value}</span>
            <span style={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Kategoriyalar</h2>
          <div style={styles.categoryGrid}>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/masters?category=${cat.slug}`}
                style={styles.catCard}
              >
                <span style={styles.catIcon}>{cat.icon}</span>
                <span style={styles.catName}>{cat.name}</span>
                {cat.masterCount !== undefined && (
                  <span style={styles.catCount}>{cat.masterCount} usta</span>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Usta sifatida ishlaysizmi?</h2>
        <p style={styles.ctaSub}>Ro'yxatdan o'ting va ko'proq mijoz toping</p>
        <Link to="/register" style={styles.ctaBtn}>Usta sifatida qo'shiling</Link>
      </section>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  hero: { background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', padding: '80px 24px', textAlign: 'center' },
  heroInner: { maxWidth: 700, margin: '0 auto' },
  heroTitle: { fontSize: 48, fontWeight: 800, color: '#fff', margin: '0 0 16px', lineHeight: 1.2 },
  heroSub: { fontSize: 18, color: '#aaa', marginBottom: 40 },
  searchBar: { display: 'flex', maxWidth: 560, margin: '0 auto', gap: 0, borderRadius: 12, overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.4)' },
  searchInput: { flex: 1, padding: '16px 20px', fontSize: 16, border: 'none', outline: 'none', background: '#fff', color: '#333' },
  searchBtn: { background: '#e94560', color: '#fff', border: 'none', padding: '16px 28px', fontSize: 16, cursor: 'pointer', fontWeight: 600 },
  statsSection: { display: 'flex', justifyContent: 'center', gap: 32, padding: '48px 24px', background: '#16213e', flexWrap: 'wrap' },
  statBox: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 },
  statIcon: { fontSize: 32 },
  statValue: { fontSize: 28, fontWeight: 800, color: '#e94560' },
  statLabel: { fontSize: 14, color: '#888' },
  section: { maxWidth: 1200, margin: '0 auto', padding: '60px 24px' },
  sectionTitle: { fontSize: 28, fontWeight: 700, color: '#fff', marginBottom: 32, textAlign: 'center' },
  categoryGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 16 },
  catCard: { background: '#16213e', border: '1px solid #0f3460', borderRadius: 12, padding: '20px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, textDecoration: 'none', transition: 'border-color 0.2s' },
  catIcon: { fontSize: 36 },
  catName: { fontSize: 14, color: '#fff', fontWeight: 500, textAlign: 'center' },
  catCount: { fontSize: 12, color: '#888' },
  ctaSection: { background: '#e94560', padding: '60px 24px', textAlign: 'center' },
  ctaTitle: { fontSize: 32, fontWeight: 700, color: '#fff', margin: '0 0 12px' },
  ctaSub: { color: 'rgba(255,255,255,0.8)', marginBottom: 32 },
  ctaBtn: { background: '#fff', color: '#e94560', textDecoration: 'none', padding: '14px 36px', borderRadius: 8, fontWeight: 700, fontSize: 16 },
};
