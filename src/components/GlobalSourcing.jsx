import { useState } from 'react';
import { glass, btn, inp, scoreColor, fmtRevenue } from '../styles/globals';
import { Spinner } from './ui/Common';
import { ALL_CHANNELS, REGIONS, CATEGORIES, PLATFORMS_F } from '../data/channels';
import { useWorkflow } from '../context/WorkflowContext';
import WorkflowBanner from './WorkflowBanner';

export default function GlobalSourcing() {
  const { sendToNext, workflow } = useWorkflow();
  const [region,   setRegion]   = useState('전체');
  const [category, setCategory] = useState('전체');
  const [platform, setPlatform] = useState('전체');
  const [sort,     setSort]     = useState('viralScore');
  const [search,   setSearch]   = useState('');
  const [selected, setSelected] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [aiLoading,setAiLoading]= useState(false);
  const [page,     setPage]     = useState(1);
  const [crawlLoading,setCrawlLoading] = useState(false);
  const [crawlLog, setCrawlLog] = useState([]);
  const [crawlDone,setCrawlDone]= useState(false);
  const [view,     setView]     = useState('table');

  const PER_PAGE = 15;

  const filtered = ALL_CHANNELS.filter((c) =>
    (region   === '전체' || c.region   === region) &&
    (category === '전체' || c.category === category) &&
    (platform === '전체' || c.platform === platform) &&
    (search   === '' || c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.topProduct.includes(search) || c.tags.some((t) => t.includes(search)))
  ).sort((a, b) =>
    sort === 'viralScore' ? b.viralScore - a.viralScore :
    sort === 'estRevenue' ? b.estRevenue - a.estRevenue :
    parseFloat(b.ctr) - parseFloat(a.ctr)
  );

  const pages = Math.ceil(filtered.length / PER_PAGE);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const regionCounts = REGIONS.slice(1).map((r) => ({ region: r, count: ALL_CHANNELS.filter((c) => c.region === r).length }));

  const simulateCrawl = () => {
    setCrawlLoading(true); setCrawlLog([]); setCrawlDone(false);
    const logs = [
      '🌐 글로벌 채널 크롤러 초기화 중...','🇺🇸 북미 채널 42개 스캔 시작...',
      '📊 YouTube 돌연변이 영상 감지: GadgetHunterUS — RGB 게이밍 마우스 (평균 대비 18.4배)',
      '🇪🇺 유럽 채널 28개 스캔 중...','💥 바이럴 감지: TechEuropa_DE — 노이즈캔슬링 이어폰 (CTR 8.9%)',
      '🌏 동남아 채널 35개 분석 중...','🔥 초고수익 감지: ShopeeTrends_TH — 콜라겐 세럼 (CTR 14.2%, 예상 ₩56M)',
      '🇯🇵 일본/한국 채널 22개 처리 중...','⚡ 돌연변이 영상: KitchenHackJP — 계란 슬라이서 (조회수 11.2M)',
      '🇸🇦 중동 채널 15개 스캔 완료...','🌎 남미 채널 8개 스캔 완료...',
      '🤖 AI 수익 잠재력 스코어링 적용 중...','📦 신규 소싱 후보 23개 발굴 완료!',
      '✅ 총 150개 채널 크롤링 완료 — 데이터베이스 업데이트됨',
    ];
    let i = 0;
    const iv = setInterval(() => {
      if (i < logs.length) { setCrawlLog((p) => [...p, logs[i]]); i++; }
      else { clearInterval(iv); setCrawlLoading(false); setCrawlDone(true); }
    }, 420);
  };

  const aiAnalyze = async (ch) => {
    setSelected(ch); setAnalysis(null); setAiLoading(true);
    // 시뮬레이션 모드 (실제 API 호출 대신 데모 데이터)
    await new Promise((r) => setTimeout(r, 1800));
    setAnalysis({
      summary: `${ch.name}은(는) ${ch.region} 시장에서 ${ch.topProduct}으로 바이럴을 만들고 있는 채널입니다. CTR ${ch.ctr}은 업계 평균의 3.2배입니다.`,
      whyViral: `${ch.category} 카테고리 특유의 "문제-해결" 스토리텔링 구조와 짧은 훅(3초 내) 구성이 핵심입니다. ${ch.platform} 알고리즘 최적화로 추천 노출이 급등하고 있습니다.`,
      koreanAdaptation: `한국 쿠팡 파트너스 연동으로 즉시 적용 가능. 한글 자막 + 한국 소비자 감성 CTA 교체 시 예상 CTR +40% 상승 가능합니다.`,
      titleIdeas: [
        `이걸 몰랐다고? ${ch.topProduct} 진짜 사용법 공개`,
        `${ch.region} 1위 크리에이터도 쓴다는 이 제품`,
        `₩${(ch.productPrice/1000).toFixed(0)}K에 이게 된다고?! 진짜임`,
      ],
      competitorRisk: '보통 (3개월 내 경쟁 채널 유입 예상)',
      timing: '지금 즉시 (바이럴 피크 진행 중)',
      expectedKRRevenue: `₩${(ch.estRevenue * 0.6 / 1000000).toFixed(1)}M / 월`,
      actionPlan: [
        `${ch.topProduct} 쿠팡/알리에서 소싱 후 샘플 주문`,
        '원본 영상 레퍼런스 분석 후 훅 스크립트 작성',
        `타입캐스트 AI 음성으로 ${ch.platform} 최적화 영상 제작`,
      ],
    });
    setAiLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <WorkflowBanner currentTab="sourcing" />
      {/* 크롤러 패널 */}
      <div style={{ ...glass, padding: 22, border: '1px solid rgba(16,185,129,0.3)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <div>
            <div style={{ color: '#34d399', fontSize: 14, fontWeight: 700 }}>🌐 글로벌 채널 크롤러</div>
            <div style={{ color: '#555', fontSize: 11, marginTop: 3 }}>전세계 150개 채널 실시간 상품 소싱 엔진</div>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 8 }}>
              {regionCounts.map((r) => (
                <div key={r.region} style={{ textAlign: 'center', background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: '6px 10px' }}>
                  <div style={{ color: '#fff', fontSize: 12, fontWeight: 700 }}>{r.count}</div>
                  <div style={{ color: '#555', fontSize: 9 }}>{r.region}</div>
                </div>
              ))}
            </div>
            <button id="btn-crawl" onClick={simulateCrawl} disabled={crawlLoading} style={{ ...btn('#10b981'), fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              {crawlLoading ? <><span>크롤링 중...</span></> : '⚡ 지금 소싱 시작'}
            </button>
          </div>
        </div>
        {crawlLog.length > 0 && (
          <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: 12, padding: 14, maxHeight: 160, overflowY: 'auto', fontFamily: 'monospace', fontSize: 11 }}>
            {crawlLog.map((l, i) => (
              <div key={i} style={{ color: l.includes('✅') ? '#10b981' : l.includes('🔥') ? '#f59e0b' : l.includes('💥') ? '#ec4899' : '#94a3b8', marginBottom: 4, animation: 'fadeIn 0.3s' }}>{l}</div>
            ))}
          </div>
        )}
        {crawlDone && (
          <div style={{ display: 'flex', gap: 12, marginTop: 12, flexWrap: 'wrap' }}>
            {[
              { label: '신규 발굴', val: '23개', c: '#10b981' },
              { label: '바이럴 감지', c: '#f59e0b', val: '8개' },
              { label: '고수익 후보', c: '#7c3aed', val: '15개' },
              { label: '최종 추천', c: '#ec4899', val: '5개' },
            ].map((s, i) => (
              <div key={i} style={{ ...glass, padding: '10px 16px', flex: 1, minWidth: 100, textAlign: 'center' }}>
                <div style={{ color: s.c, fontSize: 16, fontWeight: 800 }}>{s.val}</div>
                <div style={{ color: '#555', fontSize: 10 }}>{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 필터 */}
      <div style={{ ...glass, padding: 18 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <input id="input-search" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="🔍 채널명·상품·태그 검색..." style={{ ...inp, flex: 2, minWidth: 180 }} />
          {[
            { label: '지역',     val: region,   set: setRegion,   opts: REGIONS },
            { label: '카테고리', val: category, set: setCategory, opts: CATEGORIES },
            { label: '플랫폼',   val: platform, set: setPlatform, opts: PLATFORMS_F },
            { label: '정렬',     val: sort,     set: setSort,     opts: [{ v: 'viralScore', l: '바이럴 점수' }, { v: 'estRevenue', l: '예상 수익' }, { v: 'ctr', l: 'CTR' }] },
          ].map(({ label, val, set, opts }) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ color: '#555', fontSize: 10 }}>{label}</span>
              <select value={val} onChange={(e) => { set(e.target.value); setPage(1); }}
                style={{ ...inp, padding: '8px 12px', fontSize: 12, background: 'rgba(15,15,25,0.9)' }}>
                {opts.map((o) => typeof o === 'string' ? <option key={o} value={o}>{o}</option> : <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 4, marginTop: 16 }}>
            {['table', 'card'].map((v) => (
              <button key={v} onClick={() => setView(v)} style={{ ...btn(v === view ? '#7c3aed' : '#333'), padding: '8px 12px', fontSize: 11 }}>
                {v === 'table' ? '≡ 표' : '⊞ 카드'}
              </button>
            ))}
          </div>
        </div>
        <div style={{ color: '#555', fontSize: 11, marginTop: 10 }}>{filtered.length}개 채널 / 전체 150개</div>
      </div>

      {/* 테이블 뷰 */}
      {view === 'table' && (
        <div style={{ ...glass, padding: 0, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  {['채널', '지역/언어', '플랫폼', '카테고리', '인기 상품', '가격', '수수료', '예상수익', 'CTR', '바이럴', '분석'].map((h) => (
                    <th key={h} style={{ padding: '12px 14px', color: '#555', textAlign: 'left', whiteSpace: 'nowrap', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paged.map((ch) => (
                  <tr key={ch.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: selected?.id === ch.id ? 'rgba(124,58,237,0.08)' : 'transparent', transition: 'background 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = selected?.id === ch.id ? 'rgba(124,58,237,0.08)' : 'transparent'}>
                    <td style={{ padding: '11px 14px' }}>
                      <div style={{ color: '#e2e8f0', fontWeight: 600, whiteSpace: 'nowrap' }}>{ch.name}</div>
                      <div style={{ color: '#555', fontSize: 10 }}>{ch.subs} 구독자</div>
                    </td>
                    <td style={{ padding: '11px 14px', whiteSpace: 'nowrap' }}>
                      <div style={{ color: '#94a3b8', fontSize: 11 }}>{ch.region}</div>
                      <div style={{ color: '#555', fontSize: 10 }}>{ch.lang}</div>
                    </td>
                    <td style={{ padding: '11px 14px' }}>
                      <span style={{
                        background: ch.platform === 'YouTube' ? 'rgba(124,58,237,0.2)' : ch.platform === 'Instagram' ? 'rgba(236,72,153,0.2)' : 'rgba(6,182,212,0.2)',
                        color: ch.platform === 'YouTube' ? '#a78bfa' : ch.platform === 'Instagram' ? '#f472b6' : '#67e8f9',
                        padding: '2px 8px', borderRadius: 6, fontSize: 10, whiteSpace: 'nowrap',
                      }}>{ch.platform}</span>
                    </td>
                    <td style={{ padding: '11px 14px', color: '#94a3b8', fontSize: 11, whiteSpace: 'nowrap' }}>{ch.category}</td>
                    <td style={{ padding: '11px 14px', maxWidth: 180 }}>
                      <div style={{ color: '#ccc', fontSize: 11 }}>{ch.topProduct}</div>
                      <div style={{ display: 'flex', gap: 4, marginTop: 3, flexWrap: 'wrap' }}>
                        {ch.tags.slice(0, 2).map((t) => <span key={t} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 4, padding: '1px 5px', fontSize: 9, color: '#666' }}>#{t}</span>)}
                      </div>
                    </td>
                    <td style={{ padding: '11px 14px', color: '#e2e8f0', fontWeight: 600, whiteSpace: 'nowrap' }}>₩{ch.productPrice.toLocaleString()}</td>
                    <td style={{ padding: '11px 14px', color: ch.commRate === '13%' ? '#10b981' : '#06b6d4', fontWeight: 700 }}>{ch.commRate}</td>
                    <td style={{ padding: '11px 14px', color: '#7c3aed', fontWeight: 700, whiteSpace: 'nowrap' }}>{fmtRevenue(ch.estRevenue)}</td>
                    <td style={{ padding: '11px 14px', color: '#f59e0b', fontWeight: 700 }}>{ch.ctr}</td>
                    <td style={{ padding: '11px 14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 36, height: 5, background: 'rgba(255,255,255,0.08)', borderRadius: 3 }}>
                          <div style={{ height: '100%', width: `${ch.viralScore}%`, background: scoreColor(ch.viralScore), borderRadius: 3 }} />
                        </div>
                        <span style={{ color: scoreColor(ch.viralScore), fontWeight: 700, fontSize: 11 }}>{ch.viralScore}</span>
                        <span style={{ fontSize: 12 }}>{ch.trend}</span>
                      </div>
                    </td>
                    <td style={{ padding: '11px 14px' }}>
                      <button id={`btn-analyze-${ch.id}`} onClick={() => aiAnalyze(ch)} style={{ ...btn('#7c3aed'), padding: '6px 12px', fontSize: 11 }}>AI 분석</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, padding: 16, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} style={{ ...btn('#333'), padding: '6px 14px', fontSize: 12 }}>‹ 이전</button>
            {Array.from({ length: Math.min(7, pages) }, (_, i) => {
              const p = page <= 4 ? i + 1 : page + i - 3;
              return (p > 0 && p <= pages) ? <button key={p} onClick={() => setPage(p)} style={{ ...btn(p === page ? '#7c3aed' : '#222'), padding: '6px 12px', fontSize: 12 }}>{p}</button> : null;
            })}
            <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages} style={{ ...btn('#333'), padding: '6px 14px', fontSize: 12 }}>다음 ›</button>
            <span style={{ color: '#555', fontSize: 11 }}>{page}/{pages}페이지</span>
          </div>
        </div>
      )}

      {/* 카드 뷰 */}
      {view === 'card' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 14 }}>
          {paged.map((ch) => (
            <div key={ch.id} onClick={() => aiAnalyze(ch)} style={{ ...glass, padding: 18, cursor: 'pointer', transition: 'all 0.2s' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <div style={{ color: '#e2e8f0', fontWeight: 700, fontSize: 13 }}>{ch.name}</div>
                  <div style={{ color: '#555', fontSize: 10, marginTop: 2 }}>{ch.region} · {ch.subs} · {ch.lang}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ color: scoreColor(ch.viralScore), fontWeight: 800, fontSize: 16 }}>{ch.viralScore}</span>
                  <span style={{ fontSize: 14 }}>{ch.trend}</span>
                </div>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 10, padding: '10px 12px', marginBottom: 12 }}>
                <div style={{ color: '#aaa', fontSize: 10, marginBottom: 3 }}>인기 상품</div>
                <div style={{ color: '#e2e8f0', fontSize: 12, fontWeight: 600 }}>{ch.topProduct}</div>
                <div style={{ color: '#7c3aed', fontSize: 13, fontWeight: 800, marginTop: 4 }}>₩{ch.productPrice.toLocaleString()}</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ textAlign: 'center' }}><div style={{ color: '#10b981', fontWeight: 700, fontSize: 12 }}>{ch.commRate}</div><div style={{ color: '#555', fontSize: 9 }}>수수료</div></div>
                <div style={{ textAlign: 'center' }}><div style={{ color: '#f59e0b', fontWeight: 700, fontSize: 12 }}>{ch.ctr}</div><div style={{ color: '#555', fontSize: 9 }}>CTR</div></div>
                <div style={{ textAlign: 'center' }}><div style={{ color: '#7c3aed', fontWeight: 700, fontSize: 12 }}>{fmtRevenue(ch.estRevenue)}</div><div style={{ color: '#555', fontSize: 9 }}>예상수익</div></div>
              </div>
            </div>
          ))}
          <div style={{ gridColumn: '1/-1', display: 'flex', justifyContent: 'center', gap: 8 }}>
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} style={{ ...btn('#333'), padding: '7px 16px', fontSize: 12 }}>‹ 이전</button>
            <span style={{ color: '#555', fontSize: 12, display: 'flex', alignItems: 'center' }}>{page}/{pages}</span>
            <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages} style={{ ...btn('#333'), padding: '7px 16px', fontSize: 12 }}>다음 ›</button>
          </div>
        </div>
      )}

      {/* AI 분석 패널 */}
      {selected && (
        <div style={{ ...glass, padding: 24, border: '1px solid rgba(124,58,237,0.4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
            <div>
              <div style={{ color: '#a78bfa', fontSize: 15, fontWeight: 700 }}>🤖 AI 소싱 분석 — {selected.name}</div>
              <div style={{ color: '#555', fontSize: 11, marginTop: 3 }}>{selected.region} · {selected.platform} · {selected.topProduct}</div>
            </div>
            <button onClick={() => { setSelected(null); setAnalysis(null); }} style={{ ...btn('#444'), padding: '6px 14px', fontSize: 11 }}>✕ 닫기</button>
          </div>
          {aiLoading && <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 20 }}><Spinner /><span style={{ color: '#aaa', fontSize: 13 }}>AI가 글로벌 소싱 인사이트를 분석 중...</span></div>}
          {analysis && !analysis.error && (
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 240, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ background: 'rgba(124,58,237,0.08)', borderRadius: 12, padding: 14 }}>
                  <div style={{ color: '#aaa', fontSize: 10, marginBottom: 6 }}>📋 요약</div>
                  <div style={{ color: '#ccc', fontSize: 12, lineHeight: 1.7 }}>{analysis.summary}</div>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 12, padding: 14 }}>
                  <div style={{ color: '#aaa', fontSize: 10, marginBottom: 6 }}>🔥 바이럴 이유</div>
                  <div style={{ color: '#ccc', fontSize: 12, lineHeight: 1.7 }}>{analysis.whyViral}</div>
                </div>
                <div style={{ background: 'rgba(16,185,129,0.08)', borderRadius: 12, padding: 14 }}>
                  <div style={{ color: '#34d399', fontSize: 10, marginBottom: 6 }}>🇰🇷 한국 시장 적용</div>
                  <div style={{ color: '#ccc', fontSize: 12, lineHeight: 1.7 }}>{analysis.koreanAdaptation}</div>
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 240, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <div style={{ color: '#aaa', fontSize: 10, marginBottom: 8 }}>📌 제목 아이디어</div>
                  {(analysis.titleIdeas || []).map((t, i) => (
                    <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 6, alignItems: 'flex-start' }}>
                      <span style={{ color: '#7c3aed', minWidth: 16, fontSize: 12 }}>#{i + 1}</span>
                      <span style={{ color: '#e2e8f0', fontSize: 12, lineHeight: 1.5 }}>{t}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  {[
                    { label: '경쟁 위험', val: analysis.competitorRisk,    c: '#f87171' },
                    { label: '런칭 시기', val: analysis.timing,             c: '#06b6d4' },
                    { label: 'KR 월 수익',val: analysis.expectedKRRevenue, c: '#10b981' },
                  ].map((r, i) => (
                    <div key={i} style={{ ...glass, padding: '12px 14px', flex: 1, minWidth: 120 }}>
                      <div style={{ color: '#555', fontSize: 10 }}>{r.label}</div>
                      <div style={{ color: r.c, fontWeight: 700, fontSize: 12, marginTop: 4 }}>{r.val}</div>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ color: '#aaa', fontSize: 10, marginBottom: 8 }}>⚡ 액션 플랜</div>
                  {(analysis.actionPlan || []).map((a, i) => (
                    <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 6, padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 8 }}>
                      <span style={{ color: '#f59e0b', fontWeight: 700, minWidth: 18, fontSize: 12 }}>0{i + 1}</span>
                      <span style={{ color: '#ccc', fontSize: 12 }}>{a}</span>
                    </div>
                  ))}
                  {/* ── 워크플로우 전달 버튼 ── */}
                  <div style={{ marginTop: 18, padding: '14px 16px', background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                    <div>
                      <div style={{ color: '#a78bfa', fontSize: 12, fontWeight: 700 }}>🔗 워크플로우 연결</div>
                      <div style={{ color: '#555', fontSize: 11, marginTop: 2 }}>분석 결과를 다음 단계로 자동 전달합니다</div>
                    </div>
                    <button
                      id="btn-send-to-analysis"
                      onClick={() => sendToNext(
                        'selectedChannel',
                        { name: selected.name, topProduct: selected.topProduct, platform: selected.platform, category: selected.category, estRevenue: selected.estRevenue, ctr: selected.ctr, commRate: selected.commRate },
                        'analysis'
                      )}
                      style={{ ...btn('#7c3aed'), padding: '10px 20px', fontSize: 12 }}>
                      🔍 아이템 분석으로 전달 →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
