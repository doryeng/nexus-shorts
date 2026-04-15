import { useState } from 'react';
import { glass, btn, inp } from '../styles/globals';
import { Spinner } from './ui/Common';

const COMPETITORS = [
  { name: '스마트스토어 A',  score: 87, price: '₩32,000', rating: 4.8, reviews: 12400, update: '오늘 오전', trend: '↗' },
  { name: '알리익스프레스 B',score: 72, price: '₩8,900',  rating: 4.3, reviews: 5200,  update: '3시간 전',  trend: '→' },
  { name: '쿠팡 C',         score: 91, price: '₩28,500', rating: 4.9, reviews: 31000, update: '10분 전',   trend: '↗' },
  { name: '해외 틱톡샵 D',  score: 65, price: '₩6,200',  rating: 4.1, reviews: 2700,  update: '어제',      trend: '↘' },
];

export default function CompetitorMonitor() {
  const [kw,      setKw]      = useState('');
  const [loading, setLoading] = useState(false);
  const [data,    setData]    = useState(null);

  const run = async () => {
    if (!kw.trim()) return;
    setLoading(true); setData(null);
    await new Promise((r) => setTimeout(r, 1500));
    setData({
      keyword: kw,
      competitors: COMPETITORS.map((c) => ({ ...c, product: `${kw} - ${c.name}` })),
      insight: `"${kw}" 틈새 시장 분석: 평균 가격대 ₩19,000선. 4.8점 이상 고품질 제품이 검색 독점 중. 개선 포인트: 리뷰 수 1만 이상 경쟁자에 대항하려면 영상 스토리텔링으로 차별화가 핵심.`,
      opportunity: '경쟁이 상대적으로 낮은 가격대(₩15,000~₩25,000)에서 AI 자동화 영상으로 선점 가능. 리뷰 초반 수집 전략 필수.',
    });
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ ...glass, padding: 22 }}>
        <div style={{ color: '#ccc', fontSize: 13, fontWeight: 600, marginBottom: 14 }}>👁️ 경쟁사 모니터링</div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input id="input-competitor" value={kw} onChange={(e) => setKw(e.target.value)}
            placeholder="분석할 카테고리/제품명"
            onKeyDown={(e) => e.key === 'Enter' && run()}
            style={{ ...inp, flex: 3, minWidth: 200 }} />
          <button id="btn-monitor" onClick={run} style={btn('#ec4899')}>{loading ? '분석 중...' : '🔍 분석'}</button>
        </div>
      </div>

      {loading && <div style={{ ...glass, padding: 22, display: 'flex', alignItems: 'center', gap: 12 }}><Spinner /><span style={{ color: '#aaa', fontSize: 13 }}>시장 분석 중...</span></div>}

      {data && !data.error && (
        <>
          <div style={{ ...glass, padding: 18, overflowX: 'auto' }}>
            <div style={{ color: '#aaa', fontSize: 11, marginBottom: 12 }}>"{data.keyword}" 경쟁사 분석 결과</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, minWidth: 360 }}>
              <thead>
                <tr>{['경쟁사', '경쟁력 점수', '가격', '별점', '리뷰 수', '업데이트', '트렌드'].map((h, i) => (
                  <th key={i} style={{ padding: '6px 8px', textAlign: 'left', color: '#555', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {data.competitors.map((c, i) => (
                  <tr key={i}>
                    <td style={{ padding: '8px 8px', color: '#e2e8f0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{c.name}</td>
                    <td style={{ padding: '8px 8px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ height: 6, width: 60, background: 'rgba(255,255,255,0.07)', borderRadius: 3 }}>
                          <div style={{ height: '100%', width: `${c.score}%`, background: c.score > 85 ? '#10b981' : c.score > 70 ? '#f59e0b' : '#f87171', borderRadius: 3 }} />
                        </div>
                        <span style={{ color: c.score > 85 ? '#10b981' : c.score > 70 ? '#f59e0b' : '#f87171', fontWeight: 700 }}>{c.score}</span>
                      </div>
                    </td>
                    <td style={{ padding: '8px 8px', color: '#a78bfa', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{c.price}</td>
                    <td style={{ padding: '8px 8px', color: '#fbbf24', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>⭐ {c.rating}</td>
                    <td style={{ padding: '8px 8px', color: '#ccc', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{c.reviews.toLocaleString()}</td>
                    <td style={{ padding: '8px 8px', color: '#555', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{c.update}</td>
                    <td style={{ padding: '8px 8px', color: c.trend === '↗' ? '#10b981' : c.trend === '↘' ? '#f87171' : '#aaa', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.04)', fontSize: 16 }}>{c.trend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            {[
              { label: '시장 인사이트',     val: data.insight,      c: '#7c3aed', icon: '💡' },
              { label: '우리의 기회 포인트', val: data.opportunity,  c: '#10b981', icon: '🎯' },
            ].map((r, i) => (
              <div key={i} style={{ ...glass, padding: 18, flex: 1, minWidth: 220, border: `1px solid ${r.c}33` }}>
                <div style={{ color: r.c, fontSize: 11, fontWeight: 700, marginBottom: 8 }}>{r.icon} {r.label}</div>
                <div style={{ color: '#ccc', fontSize: 12, lineHeight: 1.7 }}>{r.val}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
