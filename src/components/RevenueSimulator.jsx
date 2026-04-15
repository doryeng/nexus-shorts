import { useState } from 'react';
import { glass, btn, inp, fmtRevenue } from '../styles/globals';

export default function RevenueSimulator() {
  const [videos,    setVideos]    = useState(10);
  const [views,     setViews]     = useState(50000);
  const [ctr,       setCtr]       = useState(3);
  const [price,     setPrice]     = useState(29000);
  const [commission,setCommission]= useState(7);
  const [period,    setPeriod]    = useState(12);

  const clicksPerVideo  = Math.round(views * (ctr / 100));
  const totalClicks     = clicksPerVideo * videos;
  const convRate        = 0.025;
  const sales           = Math.round(totalClicks * convRate);
  const revenuePerMonth = Math.round(sales * price * (commission / 100));
  const totalRevenue    = revenuePerMonth * period;
  const annualRevenue   = revenuePerMonth * 12;

  const sliders = [
    { label: '월 업로드 영상 수', min: 1,  max: 60,      val: videos,     set: setVideos,     unit: '개',   desc: `월 ${videos}개 → 주 ${Math.round(videos/4.3)}회` },
    { label: '영상당 평균 조회수', min: 1000, max: 500000, val: views,     set: setViews,      unit: '',  desc: fmtRevenue(views) + '회/영상' },
    { label: 'CTR (클릭률)',       min: 0.5, max: 15,     val: ctr,       set: setCtr,        unit: '%', step: 0.5, desc: `클릭 ${clicksPerVideo.toLocaleString()}회/영상` },
    { label: '상품 단가',          min: 5000, max: 200000, val: price,     set: setPrice,      unit: '원', step: 1000, desc: `₩${price.toLocaleString()}` },
    { label: '수수료율',           min: 1,   max: 25,     val: commission, set: setCommission, unit: '%', desc: `${commission}% (알리 13%, 쿠팡 6.7%)` },
    { label: '시뮬레이션 기간',    min: 1,   max: 36,     val: period,    set: setPeriod,     unit: '개월', desc: `${period}개월 누적` },
  ];

  const cards = [
    { label: '월 클릭 수',        val: totalClicks.toLocaleString() + '회',    c: '#7c3aed', bg: 'rgba(124,58,237,0.1)' },
    { label: '월 상품 판매량',    val: sales.toLocaleString() + '개',          c: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
    { label: '월 수익',           val: '₩' + fmtRevenue(revenuePerMonth),     c: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    { label: `${period}개월 누적`, val: '₩' + fmtRevenue(totalRevenue),       c: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    { label: '연 환산 수익',       val: '₩' + fmtRevenue(annualRevenue),      c: '#ec4899', bg: 'rgba(236,72,153,0.1)' },
    { label: 'ROI 달성 속도',      val: annualRevenue > 5000000 ? '🔥 고수익' : annualRevenue > 1000000 ? '✅ 양호' : '📈 성장 중', c: '#fff', bg: 'rgba(255,255,255,0.05)' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ ...glass, padding: 22 }}>
        <div style={{ color: '#ccc', fontSize: 13, fontWeight: 600, marginBottom: 18 }}>💰 수익 시뮬레이터</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 18 }}>
          {sliders.map((s, i) => (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ color: '#aaa', fontSize: 11 }}>{s.label}</span>
                <span style={{ color: '#7c3aed', fontSize: 11, fontWeight: 700 }}>{s.val.toLocaleString()}{s.unit}</span>
              </div>
              <input type="range" min={s.min} max={s.max} step={s.step || 1}
                value={s.val} onChange={(e) => s.set(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#7c3aed', cursor: 'pointer' }} />
              <div style={{ color: '#444', fontSize: 10, marginTop: 3 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: 12 }}>
        {cards.map((c, i) => (
          <div key={i} style={{ ...glass, padding: 18, textAlign: 'center', background: c.bg, border: `1px solid ${c.c}33` }}>
            <div style={{ color: '#555', fontSize: 10, marginBottom: 6 }}>{c.label}</div>
            <div style={{ color: c.c, fontSize: 17, fontWeight: 800, lineHeight: 1.3 }}>{c.val}</div>
          </div>
        ))}
      </div>

      {/* 성장 챕터 */}
      <div style={{ ...glass, padding: 22 }}>
        <div style={{ color: '#aaa', fontSize: 12, marginBottom: 12 }}>📅 수익 성장 로드맵</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { m: '1~2개월', label: '채널 세팅 & 첫 업로드',  rev: '₩10~30만', c: '#7c3aed' },
            { m: '3~4개월', label: '최적화 & 알고리즘 안착',  rev: '₩50~150만', c: '#06b6d4' },
            { m: '5~6개월', label: '쿠팡·알리 제휴 본격화',  rev: '₩200~500만', c: '#10b981' },
            { m: '7~12개월',label: '멀티채널 & 자동화 완성', rev: '₩500~1000만+', c: '#f59e0b' },
          ].map((r, i) => (
            <div key={i} style={{ flex: 1, minWidth: 140, padding: 14, background: `${r.c}15`, border: `1px solid ${r.c}40`, borderRadius: 12, textAlign: 'center' }}>
              <div style={{ color: r.c, fontSize: 10, fontWeight: 700, marginBottom: 4 }}>{r.m}</div>
              <div style={{ color: '#ccc', fontSize: 11, marginBottom: 6 }}>{r.label}</div>
              <div style={{ color: '#fff', fontSize: 14, fontWeight: 800 }}>{r.rev}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
