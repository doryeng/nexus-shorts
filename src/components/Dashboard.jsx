import { glass, btn } from '../styles/globals';
import { StatCard, BarChart } from './ui/Common';

const PLATFORM_DATA = [
  { month: '1월', yt: 420, ig: 180 },
  { month: '2월', yt: 680, ig: 290 },
  { month: '3월', yt: 1200, ig: 450 },
  { month: '4월', yt: 2100, ig: 780 },
  { month: '5월', yt: 3400, ig: 1200 },
  { month: '6월', yt: 5800, ig: 2100 },
];

const VIRAL = [
  { rank: 1, title: '치과의사도 깜짝 놀란 이 사탕',       views: '2.3M', ctr: '8.4%',  revenue: '₩18.2M', platform: 'YouTube' },
  { rank: 2, title: '세상에서 가장 완벽한 패드 케이스',   views: '1.8M', ctr: '7.1%',  revenue: '₩12.4M', platform: 'YouTube' },
  { rank: 3, title: '제조사도 몰랐던 볼펜의 비밀',       views: '4.1M', ctr: '9.2%',  revenue: '₩18.0M', platform: 'Instagram' },
  { rank: 4, title: '천재 개발자도 못 만든 이어폰',       views: '3.2M', ctr: '11.3%', revenue: '₩31.0M', platform: 'YouTube' },
  { rank: 5, title: '살림 고수들이 숨겨온 주방템',        views: '1.1M', ctr: '6.8%',  revenue: '₩9.7M',  platform: 'Instagram' },
];

export default function Dashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Stat Cards */}
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        {[
          { icon: '⚡', label: '총 수익 (이번달)', value: '₩47.3M', sub: '전월 대비 +38%',       color: '#7c3aed' },
          { icon: '🌍', label: '소싱 채널 수',     value: '150개',   sub: '6개 지역 커버',         color: '#10b981' },
          { icon: '🛒', label: '구매 전환율',       value: '8.7%',   sub: '업계 평균 2.1% 대비',   color: '#06b6d4' },
          { icon: '🎬', label: 'AI 제작 영상',      value: '247개',  sub: '자동 생성',              color: '#f59e0b' },
        ].map((s, i) => <StatCard key={i} {...s} />)}
      </div>

      {/* Charts */}
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ ...glass, padding: 22, flex: 2, minWidth: 260 }}>
          <div style={{ color: '#aaa', fontSize: 11, marginBottom: 14, letterSpacing: 1 }}>📈 월별 수익 트렌드 (만원)</div>
          <BarChart data={PLATFORM_DATA} />
          <div style={{ display: 'flex', gap: 14, marginTop: 10 }}>
            <span style={{ color: '#7c3aed', fontSize: 11 }}>■ YouTube</span>
            <span style={{ color: '#ec4899', fontSize: 11 }}>■ Instagram</span>
          </div>
        </div>
        <div style={{ ...glass, padding: 22, flex: 1, minWidth: 200 }}>
          <div style={{ color: '#aaa', fontSize: 11, marginBottom: 14 }}>🔥 수익 구조</div>
          {[
            { label: '쇼핑 커머스', pct: 72, c: '#7c3aed' },
            { label: 'AdSense',     pct: 18, c: '#06b6d4' },
            { label: 'Instagram DM',pct: 10, c: '#ec4899' },
          ].map((r, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ color: '#ccc', fontSize: 11 }}>{r.label}</span>
                <span style={{ color: r.c, fontSize: 11, fontWeight: 700 }}>{r.pct}%</span>
              </div>
              <div style={{ height: 5, background: 'rgba(255,255,255,0.07)', borderRadius: 3 }}>
                <div style={{ height: '100%', width: `${r.pct}%`, background: r.c, borderRadius: 3, boxShadow: `0 0 6px ${r.c}88` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Viral Table */}
      <div style={{ ...glass, padding: 20 }}>
        <div style={{ color: '#aaa', fontSize: 11, marginBottom: 14 }}>🏆 TOP 바이럴 영상</div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                {['순위', '제목', '조회수', 'CTR', '수익', '플랫폼'].map((h) => (
                  <th key={h} style={{ padding: '8px 12px', color: '#555', textAlign: 'left', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {VIRAL.map((r, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <td style={{ padding: '9px 12px', color: '#f59e0b', fontWeight: 700 }}>#{r.rank}</td>
                  <td style={{ padding: '9px 12px', color: '#e2e8f0' }}>{r.title}</td>
                  <td style={{ padding: '9px 12px', color: '#06b6d4' }}>{r.views}</td>
                  <td style={{ padding: '9px 12px', color: '#10b981' }}>{r.ctr}</td>
                  <td style={{ padding: '9px 12px', color: '#7c3aed', fontWeight: 700 }}>{r.revenue}</td>
                  <td style={{ padding: '9px 12px' }}>
                    <span style={{
                      background: r.platform === 'YouTube' ? 'rgba(124,58,237,0.2)' : 'rgba(236,72,153,0.2)',
                      color: r.platform === 'YouTube' ? '#a78bfa' : '#f472b6',
                      padding: '2px 8px', borderRadius: 6, fontSize: 10,
                    }}>{r.platform}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
