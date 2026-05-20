import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mastersApi } from '../../api/masters.api';
import { categoriesApi } from '../../api/categories.api';
import { ordersApi } from '../../api/orders.api';
import { useAuthStore } from '../../store/auth.store';
import { UserRole } from '../../types';
import type { Master, Review, Category } from '../../types';

export default function MasterDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();

  const [master, setMaster] = useState<Master | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const [orderForm, setOrderForm] = useState({
    categoryId: '',
    title: '',
    description: '',
    address: '',
    city: '',
    scheduledDate: '',
    clientPhone: '',
  });
  const [orderMsg, setOrderMsg] = useState('');
  const [orderErr, setOrderErr] = useState('');
  const [orderLoading, setOrderLoading] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([
      mastersApi.getById(Number(id)),
      categoriesApi.getAll(),
    ]).then(([mRes, cRes]) => {
      const md = mRes.data as any;
      setMaster(md.master);
      setReviews(md.reviews || []);
      const cd = cRes.data as any;
      setCategories(cd.categories || []);
      // Ustaning kategoriyasini default qilib qo'yamiz
      if (md.master?.category?.id) {
        setOrderForm(f => ({ ...f, categoryId: String(md.master.category.id) }));
      }
      // Foydalanuvchi shahrini default qilib qo'yamiz
      if (user?.city) {
        setOrderForm(f => ({ ...f, city: f.city || user.city || '' }));
      }
    }).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) { navigate('/login'); return; }
    if (!orderForm.categoryId) { setOrderErr("Kategoriyani tanlang"); return; }
    setOrderErr(''); setOrderMsg(''); setOrderLoading(true);
    try {
      await ordersApi.create({
        masterId: master!.id,
        categoryId: Number(orderForm.categoryId),
        title: orderForm.title,
        description: orderForm.description,
        address: orderForm.address,
        city: orderForm.city,
        scheduledDate: orderForm.scheduledDate || undefined,
        clientPhone: orderForm.clientPhone,
      });
      setOrderMsg("✅ Buyurtma muvaffaqiyatli yuborildi!");
      setShowOrderForm(false);
    } catch (err: any) {
      setOrderErr(err.response?.data?.message || 'Xatolik');
    } finally {
      setOrderLoading(false);
    }
  };

  if (loading) return <div style={styles.loading}>Yuklanmoqda...</div>;
  if (!master) return <div style={styles.loading}>Usta topilmadi</div>;

  const fullName = `${master.user?.firstName || ''} ${master.user?.lastName || ''}`.trim();

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Profile Card */}
        <div style={styles.profileCard}>
          <div style={styles.profileHeader}>
            <div style={styles.avatar}>
              {master.user?.avatarUrl
                ? <img src={master.user.avatarUrl} alt={fullName} style={styles.avatarImg} />
                : <span style={styles.avatarLetter}>{fullName[0] || '?'}</span>
              }
            </div>
            <div style={styles.profileInfo}>
              <div style={styles.nameRow}>
                <h1 style={styles.name}>{fullName}</h1>
                {master.isVerified && <span style={styles.verifiedBadge}>✅ Tasdiqlangan</span>}
              </div>
              <p style={styles.categoryLabel}>
                {master.category?.icon} {master.category?.name}
              </p>
              <div style={styles.statsRow}>
                <span style={styles.stat}>⭐ {Number(master.rating).toFixed(1)}</span>
                <span style={styles.stat}>📝 {master.totalReviews} sharh</span>
                <span style={styles.stat}>✅ {master.totalOrders} buyurtma</span>
              </div>
            </div>
          </div>

          <div style={styles.infoGrid}>
            {master.city && (
              <div style={styles.infoItem}>
                <span style={styles.infoIcon}>📍</span>
                <span>{master.city}{master.district ? `, ${master.district}` : ''}</span>
              </div>
            )}
            {master.experienceYears > 0 && (
              <div style={styles.infoItem}>
                <span style={styles.infoIcon}>🛠️</span>
                <span>{master.experienceYears} yillik tajriba</span>
              </div>
            )}
            {master.hourlyRate > 0 && (
              <div style={styles.infoItem}>
                <span style={styles.infoIcon}>💰</span>
                <span>{master.hourlyRate.toLocaleString()} so'm/soat</span>
              </div>
            )}
            <div style={styles.infoItem}>
              <span style={styles.infoIcon}>{master.isAvailable ? '🟢' : '🔴'}</span>
              <span>{master.isAvailable ? "Bo'sh" : "Band"}</span>
            </div>
          </div>

          {master.bio && (
            <div style={styles.bioSection}>
              <h3 style={styles.sectionTitle}>Haqida</h3>
              <p style={styles.bio}>{master.bio}</p>
            </div>
          )}

          {/* Order button or form — faqat mijozlar uchun */}
          {(!user || user.role === UserRole.CLIENT) && (
            <div style={{ marginTop: 24 }}>
              {orderMsg && <div style={styles.success}>{orderMsg}</div>}
              {!showOrderForm ? (
                <button onClick={() => setShowOrderForm(true)} style={styles.orderBtn}>
                  📋 Buyurtma berish
                </button>
              ) : (
                <div style={styles.orderForm}>
                  <h3 style={styles.sectionTitle}>Buyurtma berish</h3>
                  {orderErr && <div style={styles.error}>{orderErr}</div>}
                  <form onSubmit={handleOrder} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <select
                      value={orderForm.categoryId}
                      onChange={e => setOrderForm(f => ({ ...f, categoryId: e.target.value }))}
                      style={styles.input}
                      required
                    >
                      <option value="">Kategoriyani tanlang *</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.icon} {c.name}
                        </option>
                      ))}
                    </select>
                    <input
                      placeholder="Xizmat nomi *"
                      value={orderForm.title}
                      onChange={e => setOrderForm(f => ({ ...f, title: e.target.value }))}
                      style={styles.input}
                      required
                    />
                    <textarea
                      placeholder="Batafsil tavsif"
                      value={orderForm.description}
                      onChange={e => setOrderForm(f => ({ ...f, description: e.target.value }))}
                      style={{ ...styles.input, height: 80, resize: 'vertical' } as any}
                    />
                    <input
                      placeholder="Manzil"
                      value={orderForm.address}
                      onChange={e => setOrderForm(f => ({ ...f, address: e.target.value }))}
                      style={styles.input}
                    />
                    <input
                      placeholder="Shahar"
                      value={orderForm.city}
                      onChange={e => setOrderForm(f => ({ ...f, city: e.target.value }))}
                      style={styles.input}
                    />
                    <input
                      type="date"
                      value={orderForm.scheduledDate}
                      onChange={e => setOrderForm(f => ({ ...f, scheduledDate: e.target.value }))}
                      style={styles.input}
                      min={new Date().toISOString().split('T')[0]}
                    />
                    <input
                      placeholder="Telefon raqam"
                      value={orderForm.clientPhone}
                      onChange={e => setOrderForm(f => ({ ...f, clientPhone: e.target.value }))}
                      style={styles.input}
                    />
                    <div style={{ display: 'flex', gap: 10 }}>
                      <button type="submit" disabled={orderLoading} style={styles.orderBtn}>
                        {orderLoading ? 'Yuborilmoqda...' : 'Yuborish'}
                      </button>
                      <button type="button" onClick={() => setShowOrderForm(false)} style={styles.cancelBtn}>
                        Bekor
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Reviews */}
        <div style={styles.reviewsSection}>
          <h2 style={styles.reviewsTitle}>Sharhlar ({reviews.length})</h2>
          {reviews.length === 0 ? (
            <p style={styles.noReviews}>Hali sharh yo'q</p>
          ) : (
            reviews.map(r => (
              <div key={r.id} style={styles.reviewCard}>
                <div style={styles.reviewHeader}>
                  <span style={styles.reviewName}>
                    {r.client?.firstName} {r.client?.lastName}
                  </span>
                  <span style={styles.reviewRating}>{'⭐'.repeat(r.rating)}</span>
                </div>
                {r.comment && <p style={styles.reviewComment}>{r.comment}</p>}
                <span style={styles.reviewDate}>
                  {new Date(r.createdAt).toLocaleDateString('uz-UZ')}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { padding: '32px 24px', maxWidth: 1200, margin: '0 auto' },
  container: { display: 'grid', gridTemplateColumns: '1fr 380px', gap: 32, alignItems: 'flex-start' },
  loading: { textAlign: 'center', color: '#888', padding: 80, fontSize: 18 },
  profileCard: { background: '#16213e', border: '1px solid #0f3460', borderRadius: 16, padding: 32 },
  profileHeader: { display: 'flex', gap: 20, marginBottom: 24 },
  avatar: { width: 80, height: 80, borderRadius: '50%', background: '#0f3460', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, overflow: 'hidden' },
  avatarImg: { width: '100%', height: '100%', objectFit: 'cover' },
  avatarLetter: { fontSize: 36, color: '#e94560', fontWeight: 700 },
  profileInfo: { flex: 1 },
  nameRow: { display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  name: { margin: 0, fontSize: 24, fontWeight: 700, color: '#fff' },
  verifiedBadge: { background: 'rgba(34,197,94,0.2)', color: '#22c55e', padding: '3px 10px', borderRadius: 20, fontSize: 13 },
  categoryLabel: { color: '#888', margin: '6px 0', fontSize: 15 },
  statsRow: { display: 'flex', gap: 16, flexWrap: 'wrap' },
  stat: { color: '#aaa', fontSize: 14, background: '#0f3460', padding: '3px 12px', borderRadius: 20 },
  infoGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24, padding: '20px 0', borderTop: '1px solid #0f3460', borderBottom: '1px solid #0f3460' },
  infoItem: { display: 'flex', alignItems: 'center', gap: 8, color: '#ccc', fontSize: 14 },
  infoIcon: { fontSize: 18 },
  bioSection: { marginBottom: 8 },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: 600, marginBottom: 10 },
  bio: { color: '#aaa', lineHeight: 1.7, margin: 0, fontSize: 14 },
  orderBtn: { width: '100%', padding: '14px', background: '#e94560', color: '#fff', border: 'none', borderRadius: 10, fontSize: 16, fontWeight: 700, cursor: 'pointer' },
  cancelBtn: { flex: 1, padding: '14px', background: 'none', border: '1px solid #333', color: '#888', borderRadius: 10, cursor: 'pointer' },
  orderForm: { background: '#1a1a2e', borderRadius: 12, padding: 20 },
  input: { width: '100%', padding: '11px 14px', borderRadius: 8, border: '1px solid #0f3460', background: '#1a1a2e', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' },
  error: { background: 'rgba(233,69,96,0.15)', border: '1px solid #e94560', color: '#e94560', padding: '10px 14px', borderRadius: 8, marginBottom: 12, fontSize: 14 },
  success: { background: 'rgba(34,197,94,0.15)', border: '1px solid #22c55e', color: '#22c55e', padding: '10px 14px', borderRadius: 8, marginBottom: 12, fontSize: 14 },
  reviewsSection: { background: '#16213e', border: '1px solid #0f3460', borderRadius: 16, padding: 28 },
  reviewsTitle: { color: '#fff', margin: '0 0 20px', fontSize: 18, fontWeight: 600 },
  noReviews: { color: '#888', textAlign: 'center', padding: 20 },
  reviewCard: { background: '#1a1a2e', borderRadius: 10, padding: '14px 16px', marginBottom: 12 },
  reviewHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  reviewName: { color: '#fff', fontSize: 14, fontWeight: 600 },
  reviewRating: { fontSize: 13 },
  reviewComment: { color: '#aaa', fontSize: 13, margin: '6px 0 4px', lineHeight: 1.6 },
  reviewDate: { color: '#555', fontSize: 12 },
};
