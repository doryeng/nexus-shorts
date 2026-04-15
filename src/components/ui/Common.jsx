// ── 공통 UI 컴포넌트 ──────────────────────────────────────────────────────────
import { glass } from '../../styles/globals';

export function Spinner({ size = 8 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: size,
            height: size,
            borderRadius: '50%',
            background: '#7c3aed',
            animation: `pulse 1.2s ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function StatCard({ icon, label, value, sub, color = '#7c3aed' }) {
  return (
    <div style={{ ...glass, padding: '18px 22px', flex: 1, minWidth: 150 }}>
      <div style={{ fontSize: 24, marginBottom: 4 }}>{icon}</div>
      <div style={{ color: '#aaa', fontSize: 10, letterSpacing: 1, marginBottom: 3 }}>{label}</div>
      <div style={{ color, fontSize: 20, fontWeight: 800 }}>{value}</div>
      <div style={{ color: '#555', fontSize: 10, marginTop: 3 }}>{sub}</div>
    </div>
  );
}

export function BarChart({ data }) {
  const max = Math.max(...data.map((d) => d.yt + d.ig));
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 110, padding: '0 4px' }}>
      {data.map((d, i) => {
        const yh = ((d.yt / max) * 100) | 0;
        const ih = ((d.ig / max) * 100) | 0;
        return (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            <div style={{ width: '100%', display: 'flex', gap: 2, alignItems: 'flex-end', height: 95 }}>
              <div style={{ flex: 1, height: `${yh}%`, background: 'linear-gradient(180deg,#7c3aed,#4f46e5)', borderRadius: '4px 4px 0 0', boxShadow: '0 0 8px #7c3aed88' }} />
              <div style={{ flex: 1, height: `${ih}%`, background: 'linear-gradient(180deg,#ec4899,#f43f5e)', borderRadius: '4px 4px 0 0', boxShadow: '0 0 8px #ec489988' }} />
            </div>
            <span style={{ color: '#555', fontSize: 10 }}>{d.month}</span>
          </div>
        );
      })}
    </div>
  );
}
