import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ordersApi } from '../../api/orders.api';
import { useAuthStore } from '../../store/auth.store';
import { OrderStatus } from '../../types';
import type { Order } from '../../types';

const STATUS_LABELS: Record<OrderStatus, string> = {
  [OrderStatus.PENDING]: '⏳ Kutilmoqda',
  [OrderStatus.ACCEPTED]: '✅ Qabul qilindi',
  [OrderStatus.IN_PROGRESS]: '🔧 Jarayonda',
  [OrderStatus.COMPLETED]: '🎉 Yakunlandi',
  [OrderStatus.CANCELLED]: '❌ Bekor qilindi',
};

const STATUS_COLORS: Record<OrderStatus, string> = {
  [OrderStatus.PENDING]: '#f59e0b',
  [OrderStatus.ACCEPTED]: '#3b82f6',
  [OrderStatus.IN_PROGRESS]: '#8b5cf6',
  [OrderStatus.COMPLETED]: '#22c55e',
  [OrderStatus.CANCELLED]: '#ef4444',
};

export default function OrdersPage() {
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [reviewForm, setReviewForm] = useState<{ orderId: number; rating: number; comment: string } | null>(null);
  const [reviewMsg, setReviewMsg] = useState('');

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login'); return; }
    fetchOrders();
  }, [isAuthenticated, filter]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await ordersApi.getMy(filter || undefined);
      setOrders((res.data as any) || []);
    } catch { }
    setLoading(false);
  };

  const submitReview = async () => {
    if (!reviewForm) return;
    try {
      await ordersApi.addReview(reviewForm.orderId, reviewForm.rating, reviewForm.comment);
      setReviewMsg('✅ Sharh qoldirildi!');
      setReviewForm(null);
      fetchOrders();
    } catch (err: any) {
      setReviewMsg(err.response?.data?.message || 'Xatolik');
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Mening buyurtmalarim</h1>
        <span style={styles.count}>{orders.length} ta</span>
      </div>

      {/* Status filter tabs */}
      <div style={styles.tabs}>
        {[
          { value: '', label: 'Barchasi' },
          { value: OrderStatus.PENDING, label: '⏳ Kutilmoqda' },
          { value: OrderStatus.ACCEPTED, label: '✅ Qabul qilindi' },
          { value: OrderStatus.IN_PROGRESS, label: '🔧 Jarayonda' },
          { value: OrderStatus.COMPLETED, label: '🎉 Yakunlandi' },
          { value: OrderStatus.CANCELLED, label: '❌ Bekor qilindi' },
        ].map(tab => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            style={{ ...styles.tab, ...(filter === tab.value ? styles.tabActive : {}) }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {reviewMsg && (
        <div style={styles.reviewMsg}>{reviewMsg}</div>
      )}

      {loading ? (
        <div style={styles.loading}>Yuklanmoqda...</div>
      ) : orders.length === 0 ? (
        <div style={styles.empty}>
          <p style={{ fontSize: 48, margin: '0 0 16px' }}>📋</p>
          <p style={{ color: '#fff', fontSize: 18 }}>Buyurtma topilmadi</p>
          <p style={{ color: '#888', fontSize: 14 }}>Usta toping va buyurtma bering</p>
          <button onClick={() => navigate('/masters')} style={styles.findBtn}>Usta topish</button>
        </div>
      ) : (
        <div style={styles.list}>
          {orders.map(order => (
            <div key={order.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <div>
                  <h3 style={styles.cardTitle}>{order.title}</h3>
                  <span style={styles.category}>{order.category?.name}</span>
                </div>
                <span style={{ ...styles.statusBadge, background: STATUS_COLORS[order.status] + '22', color: STATUS_COLORS[order.status], border: `1px solid ${STATUS_COLORS[order.status]}` }}>
                  {STATUS_LABELS[order.status]}
                </span>
              </div>

              <div style={styles.cardBody}>
                {order.description && <p style={styles.desc}>{order.description}</p>}
                <div style={styles.meta}>
                  {order.master && (
                    <span>👷 {order.master.user?.firstName} {order.master.user?.lastName}</span>
                  )}
                  {order.address && <span>📍 {order.address}</span>}
                  {order.scheduledDate && <span>📅 {new Date(order.scheduledDate).toLocaleDateString('uz-UZ')}</span>}
                  {order.price && <span>💰 {order.price.toLocaleString()} so'm</span>}
                </div>
                <p style={styles.date}>Yaratildi: {new Date(order.createdAt).toLocaleDateString('uz-UZ')}</p>
              </div>

              {/* Review button for completed orders */}
              {order.status === OrderStatus.COMPLETED && order.master && (
                <div style={styles.cardFooter}>
                  {reviewForm?.orderId === order.id ? (
                    <div style={styles.reviewBox}>
                      <p style={styles.reviewLabel}>Reyting:</p>
                      <div style={styles.stars}>
                        {[1, 2, 3, 4, 5].map(s => (
                          <button
                            key={s}
                            onClick={() => setReviewForm(f => f ? { ...f, rating: s } : f)}
                            style={{ ...styles.star, color: s <= (reviewForm?.rating || 0) ? '#f59e0b' : '#444' }}
                          >
                            ★
                          </button>
                        ))}
                      </div>
                      <textarea
                        placeholder="Sharh yozing..."
                        value={reviewForm.comment}
                        onChange={e => setReviewForm(f => f ? { ...f, comment: e.target.value } : f)}
                        style={styles.textarea}
                      />
                      <div style={{ display: 'flex', gap: 10 }}>
                        <button onClick={submitReview} style={styles.submitReviewBtn}>Yuborish</button>
                        <button onClick={() => setReviewForm(null)} style={styles.cancelReviewBtn}>Bekor</button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => { setReviewMsg(''); setReviewForm({ orderId: order.id, rating: 5, comment: '' }); }}
                      style={styles.reviewBtn}
                    >
                      ⭐ Sharh qoldirish
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { maxWidth: 900, margin: '0 auto', padding: '32px 24px' },
  header: { display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 },
  title: { color: '#fff', fontSize: 28, fontWeight: 700, margin: 0 },
  count: { background: '#e94560', color: '#fff', padding: '3px 12px', borderRadius: 20, fontSize: 14, fontWeight: 600 },
  tabs: { display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 },
  tab: { padding: '8px 16px', borderRadius: 20, border: '1px solid #0f3460', background: 'none', color: '#888', cursor: 'pointer', fontSize: 13, transition: 'all 0.2s' },
  tabActive: { background: '#e94560', borderColor: '#e94560', color: '#fff' },
  loading: { textAlign: 'center', color: '#888', padding: 60 },
  empty: { textAlign: 'center', padding: '60px 24px' },
  findBtn: { marginTop: 20, padding: '12px 28px', background: '#e94560', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 15, fontWeight: 600 },
  list: { display: 'flex', flexDirection: 'column', gap: 16 },
  card: { background: '#16213e', border: '1px solid #0f3460', borderRadius: 14, overflow: 'hidden' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '20px 24px 12px', borderBottom: '1px solid #0f3460' },
  cardTitle: { color: '#fff', margin: '0 0 4px', fontSize: 17, fontWeight: 600 },
  category: { color: '#888', fontSize: 13 },
  statusBadge: { padding: '4px 14px', borderRadius: 20, fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap' },
  cardBody: { padding: '16px 24px' },
  desc: { color: '#aaa', fontSize: 14, margin: '0 0 12px', lineHeight: 1.6 },
  meta: { display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 13, color: '#888', marginBottom: 8 },
  date: { color: '#555', fontSize: 12, margin: 0 },
  cardFooter: { padding: '12px 24px 20px', borderTop: '1px solid #0f3460' },
  reviewBtn: { padding: '9px 20px', background: 'rgba(245,158,11,0.15)', border: '1px solid #f59e0b', color: '#f59e0b', borderRadius: 8, cursor: 'pointer', fontSize: 14 },
  reviewBox: { display: 'flex', flexDirection: 'column', gap: 10 },
  reviewLabel: { color: '#aaa', fontSize: 13, margin: 0 },
  stars: { display: 'flex', gap: 4 },
  star: { background: 'none', border: 'none', fontSize: 28, cursor: 'pointer', padding: 0, lineHeight: 1 },
  textarea: { width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #0f3460', background: '#1a1a2e', color: '#fff', fontSize: 14, resize: 'vertical', minHeight: 70, boxSizing: 'border-box' },
  submitReviewBtn: { padding: '9px 20px', background: '#e94560', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 14 },
  cancelReviewBtn: { padding: '9px 20px', background: 'none', border: '1px solid #333', color: '#888', borderRadius: 8, cursor: 'pointer', fontSize: 14 },
  reviewMsg: { background: 'rgba(34,197,94,0.15)', border: '1px solid #22c55e', color: '#22c55e', padding: '10px 16px', borderRadius: 8, marginBottom: 20, fontSize: 14 },
};
