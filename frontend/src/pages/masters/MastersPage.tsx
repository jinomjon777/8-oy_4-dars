import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { mastersApi } from '../../api/masters.api';
import { categoriesApi } from '../../api/categories.api';
import MasterCard from '../../components/common/MasterCard';
import type { Master, Category } from '../../types';

export default function MastersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [masters, setMasters] = useState<Master[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get('category') || '';
  const city = searchParams.get('city') || '';
  const page = parseInt(searchParams.get('page') || '1');

  const fetchMasters = useCallback(async () => {
    setLoading(true);
    try {
      const res = await mastersApi.getAll({
        category: category || undefined,
        city: city || undefined,
        page,
      });
      const data = res.data as any;
      setMasters(data.masters || []);
      setTotal(data.total || 0);
      setPages(data.pages || 1);
    } catch {}
    setLoading(false);
  }, [category, city, page]);

  useEffect(() => { fetchMasters(); }, [fetchMasters]);

  useEffect(() => {
    categoriesApi.getAll().then(res => {
      const data = res.data as any;
      setCategories(data.categories || []);
    }).catch(() => {});
  }, []);

  const setParam = (key: string, value: string) => {
    const p = new URLSearchParams(searchParams);
    if (value) p.set(key, value); else p.delete(key);
    p.delete('page');
    setSearchParams(p);
  };

  return (
    <div style={styles.page}>
      {/* Filters */}
      <aside style={styles.sidebar}>
        <h3 style={styles.sideTitle}>Filtrlar</h3>

        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Kategoriya</label>
          <select
            value={category}
            onChange={e => setParam('category', e.target.value)}
            style={styles.select}
          >
            <option value="">Barchasi</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.icon} {c.name}
              </option>
            ))}
          </select>
        </div>

        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Shahar</label>
          <input
            placeholder="Toshkent..."
            value={city}
            onChange={e => setParam('city', e.target.value)}
            style={styles.input}
          />
        </div>

        {(category || city) && (
          <button onClick={() => setSearchParams({})} style={styles.clearBtn}>
            ✕ Filtrlarni tozalash
          </button>
        )}
      </aside>

      {/* Results */}
      <main style={styles.main}>
        <div style={styles.resultsHeader}>
          <h2 style={styles.resultsTitle}>
            {category ? `${category} ustalari` : 'Barcha ustalar'}
          </h2>
          <span style={styles.count}>{total} ta topildi</span>
        </div>

        {loading ? (
          <div style={styles.loading}>Yuklanmoqda...</div>
        ) : masters.length === 0 ? (
          <div style={styles.empty}>
            <p>😕 Usta topilmadi</p>
            <p style={{ fontSize: 14, color: '#888' }}>Filtrlarni o'zgartirib ko'ring</p>
          </div>
        ) : (
          <div style={styles.grid}>
            {masters.map(m => <MasterCard key={m.id} master={m} />)}
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div style={styles.pagination}>
            {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => {
                  const sp = new URLSearchParams(searchParams);
                  sp.set('page', String(p));
                  setSearchParams(sp);
                }}
                style={{ ...styles.pageBtn, ...(p === page ? styles.pageBtnActive : {}) }}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { maxWidth: 1200, margin: '0 auto', padding: '32px 24px', display: 'flex', gap: 32, alignItems: 'flex-start' },
  sidebar: { width: 240, flexShrink: 0, background: '#16213e', border: '1px solid #0f3460', borderRadius: 12, padding: 20, position: 'sticky', top: 80 },
  sideTitle: { color: '#fff', margin: '0 0 20px', fontSize: 16, fontWeight: 600 },
  filterGroup: { marginBottom: 20 },
  filterLabel: { display: 'block', color: '#888', fontSize: 13, marginBottom: 6 },
  select: { width: '100%', padding: '9px 12px', borderRadius: 8, border: '1px solid #0f3460', background: '#1a1a2e', color: '#fff', fontSize: 14 },
  input: { width: '100%', padding: '9px 12px', borderRadius: 8, border: '1px solid #0f3460', background: '#1a1a2e', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' },
  clearBtn: { width: '100%', padding: '9px', background: 'none', border: '1px solid #333', color: '#888', borderRadius: 8, cursor: 'pointer', fontSize: 13 },
  main: { flex: 1 },
  resultsHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  resultsTitle: { color: '#fff', margin: 0, fontSize: 22, fontWeight: 700 },
  count: { color: '#888', fontSize: 14 },
  loading: { textAlign: 'center', color: '#888', padding: 60, fontSize: 16 },
  empty: { textAlign: 'center', color: '#fff', padding: 60, fontSize: 18 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 },
  pagination: { display: 'flex', gap: 8, justifyContent: 'center', marginTop: 40 },
  pageBtn: { padding: '8px 16px', background: '#16213e', border: '1px solid #0f3460', color: '#aaa', borderRadius: 8, cursor: 'pointer', fontSize: 14 },
  pageBtnActive: { background: '#e94560', borderColor: '#e94560', color: '#fff' },
};
