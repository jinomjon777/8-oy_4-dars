export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <span style={styles.text}>🔧 UstaTop © 2025 — Professional usta topish platformasi</span>
      </div>
    </footer>
  );
}

const styles: Record<string, React.CSSProperties> = {
  footer: { background: '#1a1a2e', borderTop: '1px solid #333', padding: '20px 24px', marginTop: 'auto' },
  container: { maxWidth: 1200, margin: '0 auto', textAlign: 'center' },
  text: { color: '#666', fontSize: 14 },
};
