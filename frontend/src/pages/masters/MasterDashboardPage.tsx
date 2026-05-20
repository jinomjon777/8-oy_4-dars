import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mastersApi } from '../../api/masters.api';
import { ordersApi } from '../../api/orders.api';
import { authApi } from '../../api/auth.api';
import { useAuthStore } from '../../store/auth.store';
import { OrderStatus, UserRole } from '../../types';
import type { Order } from '../../types';

const STATUS_LABELS: Record<string, string> = {
  pending: '⏳ Kutilmoqda',
  accepted: '✅ Qabul qilindi',
  in_progress: '🔧 Jarayonda',
  completed: '🎉 Yakunlandi',
  cancelled: '❌ Bekor',
};

const STATUS_COLORS: Record<string, string> = {
  pending: '#f59e0b',
  accepted: '#3b82f6',
  in_progress: '#8b5cf6',
  completed: '#22c55e',
  cancelled: '#ef4444',
};

export default function MasterDashboardPage() {
  const { user, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [masterProfile, setMasterProfile] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);
  const [editForm, setEditForm] = useState({
    bio: '', experienceYears: 0, hourlyRate: 0, city: '', district: '',
  });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!isAuthenticated || user?.role !== UserRole.MASTER) {
      navigate('/');
      return;
    }
    fetchData();
  }, [isAuthenticated, user, filter]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [ordRes, profRes] = await Promise.all([
        mastersApi.getMyOrders(filter || undefined),
        authApi.getProfile(),
      ]);
      setOrders((ordRes.data as any) || []);

      const profData = profRes.data as any;
      if (profData.masterProfile) {
        setMasterProfile(profData.masterProfile);
        // Edit formga mavjud qiymatlarni yozamiz
        setEditForm({
          bio: profData.masterProfile.bio || '',
          experienceYears: profData.masterProfile.experienceYears || 0,
          hourlyRate: profData.masterProfile.hourlyRate || 0,
          city: profData.masterProfile.city || user?.city || '',
          district: profData.masterProfile.district || '',
        });
      }
    } catch {
      setMsg('❌ Ma\'lumot yuklanmadi');
    }
    setLoading(false);
  };

  const handleStatusChange = async (orderId: number, status: string) => {
    try {
      await ordersApi.updateStatus(orderId, status);
      setOrders(prev =>
        prev.map(o => o.id === orderId ? { ...o, status: status as OrderStatus } : o),
      );
    } catch (err: any) {
      alert(err.response?.data?.message || 'Xatolik');
    }
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    setMsg('');
    try {
      await mastersApi.updateProfile(editForm);
      setMsg('✅ Profil yangilandi!');
      setEditMode(false);
      fetchData();
    } catch {
      setMsg('❌ Saqlashda xatolik');
    }
    setSaving(false);
  };

  const completedCount = orders.filter(o => o.status === OrderStatus.COMPLETED).length;
  const pendingCount = orders.filter(o => o.status === OrderStatus.PENDING).length;
  const activeCount = orders.filter(
    o => o.status === OrderStatus.ACCEPTED || o.status === OrderStatus.IN_PROGRESS,
  ).length;

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Usta paneli</h1>
        <p style={styles.greeting}>Xush kelibsiz, {user?.firstName}!</p>
      </div>

      {/* Stats */}
      <div style={styles.statsGrid}>
        {[
          { label: 'Jami buyurtma', value: orders.length, icon: '📋', color: '#3b82f6' },
          { label: 'Kutilmoqda', value: pendingCount, icon: '⏳', color: '#f59e0b' },
          { label: 'Faol', value: activeCount, icon: '🔧', color: '#8b5cf6' },
          { label: 'Yakunlangan', value: completedCount, icon: '✅', color: '#22c55e' },
        ].map(s => (
          <div key={s.label} style={{ ...styles.statCard, borderColor: s.color + '44' }}>
            <span style={{ fontSize: 32 }}>{s.icon}</span>
            <span style={{ ...styles.statValue, color: s.color }}>{s.value}</span>
            <span style={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      {msg && (
        <div style={{
          ...styles.msgBox,
          background: msg.startsWith('✅') ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
          borderColor: msg.startsWith('✅') ? '#22c55e' : '#ef4444',
          color: msg.startsWith('✅') ? '#22c55e' : '#ef4444',
        }}>
          {msg}
        </div>
      )}

      <div style={styles.grid}>
        {/* Orders column */}
        <div>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Buyurtmalar</h2>
            <div style={styles.tabs}>
              {['', 'pending', 'accepted', 'in_progress', 'completed'].map(s => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  style={{ ...styles.tab, ...(filter === s ? styles.tabActive : {}) }}
                >
                  {s ? STATUS_LABELS[s] : 'Barchasi'}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div style={styles.loading}>Yuklanmoqda...</div>
          ) : orders.length === 0 ? (
            <div style={styles.empty}>
              <p style={{ fontSize: 40, margin: '0 0 12px' }}>📭</p>
              <p>Buyurtma topilmadi</p>
            </div>
          ) : (
            <div style={styles.orderList}>
              {orders.map(order => (
                <div key={order.id} style={styles.orderCard}>
                  <div style={styles.orderTop}>
                    <div>
                      <h4 style={styles.orderTitle}>{order.title}</h4>
                      <span style={styles.orderCategory}>{(order as any).category?.name}</span>
                    </div>
                    <span style={{
                      ...styles.badge,
                      background: (STATUS_COLORS[order.status] || '#888') + '22',
                      color: STATUS_COLORS[order.status] || '#888',
                      border: `1px solid ${STATUS_COLORS[order.status] || '#888'}`,
                    }}>
                      {STATUS_LABELS[order.status] || order.status}
                    </span>
                  </div>

                  <div style={styles.orderMeta}>
                    {(order.client?.firstName) && (
                      <span>👤 {order.client.firstName} {order.client.lastName}</span>
                    )}
                    {(order as any).address && <span>📍 {(order as any).address}</span>}
                    {(order as any).scheduledDate && (
                      <span>📅 {new Date((order as any).scheduledDate).toLocaleDateString('uz-UZ')}</span>
                    )}
                    {((order as any).clientPhone || order.client?.phone) && (
                      <a
                        href={`tel:${(order as any).clientPhone || order.client?.phone}`}
                        style={styles.phoneLink}
                      >
                        📞 {(order as any).clientPhone || order.client?.phone}
                      </a>
                    )}
                  </div>

                  {(order as any).description && (
                    <p style={styles.orderDesc}>{(order as any).description}</p>
                  )}

                  {/* Status action buttons */}
                  <div style={styles.actionRow}>
                    {order.status === OrderStatus.PENDING && (
                      <>
                        <button
                          onClick={() => handleStatusChange(order.id, 'accepted')}
                          style={styles.acceptBtn}
                        >
                          ✅ Qabul qilish
                        </button>
                        <button
                          onClick={() => handleStatusChange(order.id, 'cancelled')}
                          style={styles.rejectBtn}
                        >
                          ❌ Rad etish
                        </button>
                      </>
                    )}
                    {order.status === OrderStatus.ACCEPTED && (
                      <button
                        onClick={() => handleStatusChange(order.id, 'in_progress')}
                        style={styles.progressBtn}
                      >
                        🔧 Boshlash
                      </button>
                    )}
                    {order.status === OrderStatus.IN_PROGRESS && (
                      <button
                        onClick={() => handleStatusChange(order.id, 'completed')}
                        style={styles.completeBtn}
                      >
                        🎉 Yakunlash
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profile edit */}
        <div style={styles.profilePanel}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Profilim</h2>
            <button onClick={() => setEditMode(!editMode)} style={styles.editBtn}>
              {editMode ? 'Bekor' : '✏️ Tahrirlash'}
            </button>
          </div>

          {editMode ? (
            <div style={styles.editForm}>
              <label style={styles.label}>Bio</label>
              <textarea
                value={editForm.bio}
                onChange={e => setEditForm(f => ({ ...f, bio: e.target.value }))}
                placeholder="O'zingiz haqingizda..."
                style={styles.textarea}
              />
              <label style={styles.label}>Tajriba (yil)</label>
              <input
                type="number"
                min={0}
                value={editForm.experienceYears}
                onChange={e => setEditForm(f => ({ ...f, experienceYears: +e.target.value }))}
                style={styles.input}
              />
              <label style={styles.label}>Soatlik narx (so'm)</label>
              <input
                type="number"
                min={0}
                value={editForm.hourlyRate}
                onChange={e => setEditForm(f => ({ ...f, hourlyRate: +e.target.value }))}
                style={styles.input}
              />
              <label style={styles.label}>Shahar</label>
              <input
                value={editForm.city}
                onChange={e => setEditForm(f => ({ ...f, city: e.target.value }))}
                style={styles.input}
                placeholder="Toshkent"
              />
              <label style={styles.label}>Tuman</label>
              <input
                value={editForm.district}
                onChange={e => setEditForm(f => ({ ...f, district: e.target.value }))}
                style={styles.input}
                placeholder="Yunusobod"
              />
              <button onClick={handleSaveProfile} disabled={saving} style={styles.saveBtn}>
                {saving ? 'Saqlanmoqda...' : '💾 Saqlash'}
              </button>
            </div>
          ) : (
            <div style={styles.profileInfo}>
              <div style={styles.profileAvatar}>
                <span style={styles.avatarLetter}>{user?.firstName?.[0] || '?'}</span>
              </div>
              <p style={styles.profileName}>{user?.firstName} {user?.lastName}</p>
              <p style={styles.profilePhone}>{user?.phone}</p>
              {masterProfile?.city && <p style={styles.profileCity}>📍 {masterProfile.city}</p>}
              {masterProfile?.rating > 0 && (
                <p style={styles.profileCity}>⭐ {Number(masterProfile.rating).toFixed(1)} reyting</p>
              )}
              {masterProfile?.hourlyRate > 0 && (
                <p style={styles.profileCity}>💰 {masterProfile.hourlyRate.toLocaleString()} so'm/soat</p>
              )}
              {masterProfile?.bio && (
                <p style={{ ...styles.profileCity, textAlign: 'center', fontSize: 13 }}>
                  {masterProfile.bio}
                </p>
              )}
              <p style={styles.profileHint}>Profilni tahrirlash uchun "Tahrirlash" tugmasini bosing</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { maxWidth: 1200, margin: '0 auto', padding: '32px 24px' },
  header: { marginBottom: 32 },
  title: { color: '#fff', fontSize: 30, fontWeight: 800, margin: '0 0 4px' },
  greeting: { color: '#888', margin: 0, fontSize: 15 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 },
  statCard: { background: '#16213e', border: '1px solid', borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 },
  statValue: { fontSize: 32, fontWeight: 800 },
  statLabel: { color: '#888', fontSize: 13 },
  msgBox: { border: '1px solid', padding: '10px 16px', borderRadius: 8, marginBottom: 24, fontSize: 14 },
  grid: { display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32, alignItems: 'flex-start' },
  sectionHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 700, margin: 0 },
  tabs: { display: 'flex', gap: 6, flexWrap: 'wrap' },
  tab: { padding: '6px 12px', borderRadius: 20, border: '1px solid #0f3460', background: 'none', color: '#888', cursor: 'pointer', fontSize: 12 },
  tabActive: { background: '#e94560', borderColor: '#e94560', color: '#fff' },
  loading: { textAlign: 'center', color: '#888', padding: 40 },
  empty: { textAlign: 'center', color: '#888', padding: 40, background: '#16213e', borderRadius: 12 },
  orderList: { display: 'flex', flexDirection: 'column', gap: 14 },
  orderCard: { background: '#16213e', border: '1px solid #0f3460', borderRadius: 12, padding: 20 },
  orderTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  orderTitle: { color: '#fff', margin: '0 0 4px', fontSize: 15, fontWeight: 600 },
  orderCategory: { color: '#888', fontSize: 12 },
  badge: { padding: '3px 12px', borderRadius: 20, fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap' },
  orderMeta: { display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 13, color: '#888', marginBottom: 8 },
  phoneLink: { color: '#3b82f6', textDecoration: 'none', fontSize: 13 },
  orderDesc: { color: '#aaa', fontSize: 13, margin: '8px 0', lineHeight: 1.5 },
  actionRow: { display: 'flex', gap: 10, marginTop: 14 },
  acceptBtn: { padding: '8px 16px', background: 'rgba(34,197,94,0.15)', border: '1px solid #22c55e', color: '#22c55e', borderRadius: 8, cursor: 'pointer', fontSize: 13 },
  rejectBtn: { padding: '8px 16px', background: 'rgba(239,68,68,0.15)', border: '1px solid #ef4444', color: '#ef4444', borderRadius: 8, cursor: 'pointer', fontSize: 13 },
  progressBtn: { padding: '8px 16px', background: 'rgba(139,92,246,0.15)', border: '1px solid #8b5cf6', color: '#8b5cf6', borderRadius: 8, cursor: 'pointer', fontSize: 13 },
  completeBtn: { padding: '8px 16px', background: 'rgba(34,197,94,0.15)', border: '1px solid #22c55e', color: '#22c55e', borderRadius: 8, cursor: 'pointer', fontSize: 13 },
  profilePanel: { background: '#16213e', border: '1px solid #0f3460', borderRadius: 14, padding: 24, position: 'sticky', top: 80 },
  editBtn: { padding: '6px 16px', background: 'none', border: '1px solid #0f3460', color: '#aaa', borderRadius: 8, cursor: 'pointer', fontSize: 13 },
  editForm: { display: 'flex', flexDirection: 'column', gap: 10 },
  label: { color: '#888', fontSize: 13 },
  input: { width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #0f3460', background: '#1a1a2e', color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' },
  textarea: { width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #0f3460', background: '#1a1a2e', color: '#fff', fontSize: 14, minHeight: 80, resize: 'vertical', boxSizing: 'border-box' },
  saveBtn: { padding: '11px', background: '#e94560', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 14, fontWeight: 700, marginTop: 4 },
  profileInfo: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, paddingTop: 8 },
  profileAvatar: { width: 72, height: 72, borderRadius: '50%', background: '#0f3460', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  avatarLetter: { fontSize: 30, color: '#e94560', fontWeight: 700 },
  profileName: { color: '#fff', fontSize: 18, fontWeight: 600, margin: 0 },
  profilePhone: { color: '#888', fontSize: 14, margin: 0 },
  profileCity: { color: '#888', fontSize: 14, margin: 0 },
  profileHint: { color: '#555', fontSize: 12, textAlign: 'center', marginTop: 8 },
};
