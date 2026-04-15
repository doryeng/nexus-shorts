// ── Shared Design Tokens ──────────────────────────────────────────────────────

export const glass = {
  background: 'rgba(255,255,255,0.05)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: '20px',
  boxShadow: '0 8px 32px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.1)',
};

export const btn = (c = '#7c3aed', full = false) => ({
  background: `linear-gradient(135deg,${c}cc,${c}88)`,
  border: `1px solid ${c}`,
  borderRadius: 12,
  color: '#fff',
  padding: '10px 22px',
  cursor: 'pointer',
  fontFamily: "'Noto Sans KR',sans-serif",
  fontWeight: 600,
  fontSize: 13,
  boxShadow: `0 0 20px ${c}55`,
  transition: 'all 0.25s',
  width: full ? '100%' : 'auto',
});

export const inp = {
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 12,
  padding: '11px 15px',
  color: '#e2e8f0',
  fontSize: 13,
  fontFamily: "'Noto Sans KR',sans-serif",
};

export const scoreColor = (s) => s >= 90 ? '#10b981' : s >= 75 ? '#f59e0b' : '#94a3b8';
export const fmtRevenue = (n) => '₩' + (n / 1000000).toFixed(1) + 'M';
