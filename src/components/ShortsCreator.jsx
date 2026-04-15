import { useState, useEffect } from 'react';
import { glass, btn, inp } from '../styles/globals';
import { useWorkflow } from '../context/WorkflowContext';
import WorkflowBanner from './WorkflowBanner';

// ── 장면 기본 템플릿 ──────────────────────────────────────────
const buildScenes = (product, script, hook) => {
  const baseHook = hook || `"${product}? 이걸 몰랐다니..."`;
  const lines = script ? script.split('\n').filter((l) => l.trim()) : [];

  return [
    {
      id: 1,
      label: '훅 (Hook)',
      duration: 3,
      icon: '⚡',
      color: '#f59e0b',
      description: '첫 3초가 전부! 멈춰서 보게 만드는 한 문장',
      text: baseHook,
      bgType: 'gradient',
      bgValue: 'linear-gradient(135deg,#f59e0b22,#ef444422)',
      textEffect: '깜빡임 강조',
      textSize: 'XL',
      completed: false,
    },
    {
      id: 2,
      label: '문제 제기',
      duration: 5,
      icon: '😤',
      color: '#ef4444',
      description: '시청자가 공감하는 문제 상황 제시',
      text: lines[2] || `혹시 이런 경험 있으셨나요?\n비싼 제품에 실망한 적...`,
      bgType: 'color',
      bgValue: '#0f0007',
      textEffect: '슬라이드 인',
      textSize: 'L',
      completed: false,
    },
    {
      id: 3,
      label: '제품 소개',
      duration: 8,
      icon: '✨',
      color: '#7c3aed',
      description: '제품 시연 + 핵심 기능 3가지 강조',
      text: `${product}\n✓ 기능 1: 즉시 사용 가능\n✓ 기능 2: 가격 대비 최고\n✓ 기능 3: 검증된 품질`,
      bgType: 'gradient',
      bgValue: 'linear-gradient(135deg,#7c3aed22,#06b6d422)',
      textEffect: '등장 효과',
      textSize: 'M',
      completed: false,
    },
    {
      id: 4,
      label: '사회적 증거',
      duration: 5,
      icon: '⭐',
      color: '#10b981',
      description: '구매 후기·수치로 신뢰감 형성',
      text: `실제 구매자 리뷰 ★4.8\n"이거 없이는 못 살겠어요"\n지난달 구매자 12,400명`,
      bgType: 'color',
      bgValue: '#00100a',
      textEffect: '카운트업',
      textSize: 'L',
      completed: false,
    },
    {
      id: 5,
      label: 'CTA (행동 유도)',
      duration: 4,
      icon: '🛒',
      color: '#06b6d4',
      description: '지금 바로 클릭하게 만드는 마무리',
      text: `지금 바로 링크 클릭! 👆\n오늘만 특가!`,
      bgType: 'gradient',
      bgValue: 'linear-gradient(135deg,#06b6d422,#7c3aed22)',
      textEffect: '펄스 강조',
      textSize: 'XL',
      completed: false,
    },
  ];
};

// ── 썸네일 텍스트 프리셋 ──────────────────────────────────────
const THUMBNAIL_PRESETS = [
  { label: '충격형',   top: '이걸 아직도', bottom: '모른다고?',    bg: '#1a0000', accent: '#ef4444' },
  { label: '숫자형',   top: '10만명이',   bottom: '선택한 이유',   bg: '#000a1a', accent: '#3b82f6' },
  { label: '비교형',   top: '기존 vs',    bottom: '이 제품',       bg: '#0a001a', accent: '#7c3aed' },
  { label: '후기형',   top: '실제 후기',  bottom: '★ 4.8 솔직 리뷰', bg: '#001a0a', accent: '#10b981' },
  { label: '가격형',   top: '단돈',       bottom: '에 이 퀄리티?', bg: '#1a1000', accent: '#f59e0b' },
];

const BG_COLORS = ['#0a0a0f', '#0f0007', '#000a1a', '#0a001a', '#001a0a', '#1a1000'];
const TEXT_EFFECTS = ['깜빡임 강조', '슬라이드 인', '등장 효과', '카운트업', '펄스 강조', '타이핑 효과'];
const TEXT_SIZES   = ['S', 'M', 'L', 'XL'];

// ── BGM 목록 ──────────────────────────────────────────────────
const BGM_LIST = [
  { id: 'upbeat',   label: '🔥 신나는 에너지',  desc: '120 BPM · 젊은 층 공략',     color: '#f59e0b' },
  { id: 'calm',     label: '🌊 차분한 감성',     desc: '70 BPM · 신뢰감 형성',       color: '#06b6d4' },
  { id: 'dramatic', label: '🎬 드라마틱 긴장감', desc: '90 BPM · 반전 효과 극대화',   color: '#ef4444' },
  { id: 'chill',    label: '😎 트렌디 힙합',     desc: '95 BPM · MZ 세대 어필',       color: '#7c3aed' },
  { id: 'none',     label: '🔇 BGM 없음',        desc: '나레이션만 집중',              color: '#555' },
];

// ── 체크리스트 ────────────────────────────────────────────────
const buildChecklist = (platform) => [
  { id: 'script',     label: '대본 최종 확인 (60초 이내)',                             done: true },
  { id: 'voice',      label: 'TTS / 나레이션 녹음 완료',                               done: false },
  { id: 'scenes',     label: '5개 장면 영상 / 사진 소재 준비',                         done: false },
  { id: 'subtitles',  label: '자막 입력 완료 (CapCut 자동 자막 활용)',                  done: false },
  { id: 'bgm',        label: 'BGM 삽입 + 볼륨 믹스 (나레이션 100%, BGM 20%)',          done: false },
  { id: 'thumbnail',  label: '썸네일 이미지 제작 (1080 × 1920px)',                     done: false },
  { id: 'hashtag',    label: `해시태그 10~15개 준비 (#${platform || 'shorts'} 포함)`,  done: false },
  { id: 'link',       label: '설명란 제휴 링크 + 단축 URL 준비',                        done: false },
  { id: 'schedule',   label: '최적 업로드 시간 예약 설정',                              done: false },
  { id: 'publish',    label: `${platform || 'YouTube'} 업로드 + 커뮤니티 탭 예고`,     done: false },
];

// ────────────────────────────────────────────────────────────────
export default function ShortsCreator() {
  const { workflow } = useWorkflow();

  const product  = workflow.analyzedItem?.productName
    || workflow.selectedChannel?.topProduct || '제품명';
  const script   = workflow.generatedScript || '';
  const hookIdea = workflow.analyzedItem?.hookIdeas?.[0] || '';
  const platform = workflow.selectedChannel?.platform || 'YouTube';

  const [scenes,       setScenes]       = useState(() => buildScenes(product, script, hookIdea));
  const [activeScene,  setActiveScene]  = useState(1);
  const [bgm,          setBgm]          = useState('upbeat');
  const [thumbPreset,  setThumbPreset]  = useState(0);
  const [thumbProduct, setThumbProduct] = useState(product);
  const [checklist,    setChecklist]    = useState(() => buildChecklist(platform));
  const [showPreview,  setShowPreview]  = useState(false);
  const [tab,          setTab]          = useState('scenes'); // scenes | thumbnail | bgm | checklist

  // 워크플로우 데이터 변경 시 장면 재생성
  useEffect(() => {
    setScenes(buildScenes(product, script, hookIdea));
    setThumbProduct(product);
    setChecklist(buildChecklist(platform));
  }, [workflow.analyzedItem, workflow.generatedScript]);

  const totalDuration = scenes.reduce((s, sc) => s + sc.duration, 0);
  const completedCount = checklist.filter((c) => c.done).length;
  const selectedScene  = scenes.find((s) => s.id === activeScene);

  const updateScene = (id, key, val) =>
    setScenes((prev) => prev.map((s) => s.id === id ? { ...s, [key]: val } : s));

  const toggleCheck = (cid) =>
    setChecklist((prev) => prev.map((c) => c.id === cid ? { ...c, done: !c.done } : c));

  const copyScript = () => {
    const full = scenes.map((s) => `[${s.label}]\n${s.text}`).join('\n\n');
    navigator.clipboard?.writeText(full);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <WorkflowBanner currentTab="creator" />

      {/* 헤더 카드 */}
      <div style={{ ...glass, padding: '18px 22px', border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.04)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ color: '#fff', fontSize: 16, fontWeight: 800 }}>🎬 쇼츠 제작실</div>
            <div style={{ color: '#555', fontSize: 12, marginTop: 3 }}>
              이전 단계 데이터가 자동 반영됩니다 — 제품: <strong style={{ color: '#a78bfa' }}>{product}</strong> · 플랫폼: <strong style={{ color: '#67e8f9' }}>{platform}</strong> · 예상 길이: <strong style={{ color: '#fbbf24' }}>{totalDuration}초</strong>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={copyScript} style={{ ...btn('#555'), padding: '8px 14px', fontSize: 11 }}>📋 전체 대본 복사</button>
            <button onClick={() => setShowPreview(!showPreview)} style={{ ...btn('#ef4444'), padding: '8px 14px', fontSize: 11 }}>
              {showPreview ? '◀ 닫기' : '▶ 프리뷰'}
            </button>
          </div>
        </div>
      </div>

      {/* ── 프리뷰 패널 ── */}
      {showPreview && selectedScene && (
        <div style={{ ...glass, padding: 22, border: '1px solid rgba(239,68,68,0.2)' }}>
          <div style={{ color: '#aaa', fontSize: 10, marginBottom: 14 }}>📱 모바일 프리뷰 — {selectedScene.label}</div>
          <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            {/* 폰 목업 */}
            <div style={{ width: 160, height: 284, background: selectedScene.bgValue, borderRadius: 22, border: '2px solid rgba(255,255,255,0.15)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 16, position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
              <div style={{ position: 'absolute', inset: 0, background: selectedScene.bgValue }} />
              <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{selectedScene.icon}</div>
                <div style={{ color: '#fff', fontSize: selectedScene.textSize === 'XL' ? 14 : selectedScene.textSize === 'L' ? 12 : 10, fontWeight: 800, textAlign: 'center', lineHeight: 1.5, whiteSpace: 'pre-line' }}>
                  {selectedScene.text}
                </div>
              </div>
              {/* 타임라인 바 */}
              <div style={{ position: 'absolute', bottom: 8, left: 8, right: 8, height: 2, background: 'rgba(255,255,255,0.15)', borderRadius: 1 }}>
                <div style={{ width: '40%', height: '100%', background: selectedScene.color, borderRadius: 1 }} />
              </div>
            </div>
            {/* 장면 정보 */}
            <div style={{ flex: 1, minWidth: 180 }}>
              <div style={{ color: selectedScene.color, fontSize: 13, fontWeight: 700, marginBottom: 8 }}>{selectedScene.icon} {selectedScene.label}</div>
              <div style={{ color: '#ccc', fontSize: 12, lineHeight: 1.7, marginBottom: 12 }}>{selectedScene.description}</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {[['재생 시간', `${selectedScene.duration}초`, '#fbbf24'], ['텍스트 효과', selectedScene.textEffect, '#a78bfa'], ['텍스트 크기', selectedScene.textSize, '#67e8f9']].map(([k, v, c], i) => (
                  <div key={i} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: '6px 10px' }}>
                    <div style={{ color: '#444', fontSize: 9 }}>{k}</div>
                    <div style={{ color: c, fontSize: 12, fontWeight: 700 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 탭 메뉴 ── */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {[['scenes', '🎬 장면 편집'], ['thumbnail', '🖼️ 썸네일'], ['bgm', '🎵 BGM'], ['checklist', `✅ 체크리스트 (${completedCount}/${checklist.length})`]].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{ ...btn(tab === id ? '#7c3aed' : '#333'), padding: '8px 16px', fontSize: 12, opacity: tab === id ? 1 : 0.7 }}>
            {label}
          </button>
        ))}
      </div>

      {/* ════════════════ 장면 편집 탭 ════════════════ */}
      {tab === 'scenes' && (
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          {/* 왼쪽: 장면 목록 타임라인 */}
          <div style={{ flex: '0 0 220px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ color: '#555', fontSize: 10, marginBottom: 4 }}>📽️ 장면 순서 ({totalDuration}초)</div>
            {scenes.map((sc, i) => (
              <div key={sc.id} onClick={() => setActiveScene(sc.id)}
                style={{ ...glass, padding: '12px 14px', cursor: 'pointer', border: `1px solid ${activeScene === sc.id ? sc.color : 'rgba(255,255,255,0.06)'}`, background: activeScene === sc.id ? `${sc.color}18` : '', transition: 'all 0.2s' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{ fontSize: 14 }}>{sc.icon}</span>
                    <div>
                      <div style={{ color: activeScene === sc.id ? sc.color : '#ccc', fontSize: 11, fontWeight: 700 }}>{sc.label}</div>
                      <div style={{ color: '#444', fontSize: 9 }}>{sc.duration}초</div>
                    </div>
                  </div>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: sc.completed ? '#10b981' : 'rgba(255,255,255,0.1)' }} />
                </div>
                {/* 미니 타임바 */}
                <div style={{ height: 2, background: 'rgba(255,255,255,0.05)', borderRadius: 1, marginTop: 8 }}>
                  <div style={{ width: `${(sc.duration / totalDuration) * 100}%`, height: '100%', background: sc.color, borderRadius: 1 }} />
                </div>
              </div>
            ))}
            <div style={{ ...glass, padding: '10px 14px', background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.2)' }}>
              <div style={{ color: '#34d399', fontSize: 10, fontWeight: 700 }}>⏱️ 총 예상 길이</div>
              <div style={{ color: '#fff', fontSize: 18, fontWeight: 900 }}>{totalDuration}초</div>
              <div style={{ color: totalDuration <= 60 ? '#34d399' : '#f87171', fontSize: 9 }}>
                {totalDuration <= 60 ? '✓ 쇼츠 최적 길이' : '⚠ 60초 이내로 줄이세요'}
              </div>
            </div>
          </div>

          {/* 오른쪽: 선택된 장면 편집 */}
          {selectedScene && (
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ ...glass, padding: 20, border: `1px solid ${selectedScene.color}44` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <div style={{ color: selectedScene.color, fontSize: 14, fontWeight: 700 }}>{selectedScene.icon} {selectedScene.label} 편집</div>
                  <button onClick={() => updateScene(selectedScene.id, 'completed', !selectedScene.completed)}
                    style={{ ...btn(selectedScene.completed ? '#10b981' : '#333'), padding: '5px 10px', fontSize: 10 }}>
                    {selectedScene.completed ? '✅ 완료' : '○ 미완료'}
                  </button>
                </div>

                <div style={{ color: '#555', fontSize: 11, marginBottom: 10 }}>{selectedScene.description}</div>

                {/* 텍스트 편집 */}
                <div style={{ marginBottom: 12 }}>
                  <div style={{ color: '#555', fontSize: 10, marginBottom: 5 }}>📝 화면 텍스트 (자막 / 오버레이)</div>
                  <textarea value={selectedScene.text}
                    onChange={(e) => updateScene(selectedScene.id, 'text', e.target.value)}
                    style={{ ...inp, width: '100%', minHeight: 90, boxSizing: 'border-box', resize: 'vertical', fontSize: 12, lineHeight: 1.7, whiteSpace: 'pre-wrap' }} />
                </div>

                {/* 재생 시간 */}
                <div style={{ marginBottom: 12 }}>
                  <div style={{ color: '#555', fontSize: 10, marginBottom: 5 }}>⏱️ 이 장면 길이: <strong style={{ color: selectedScene.color }}>{selectedScene.duration}초</strong></div>
                  <input type="range" min={1} max={20} value={selectedScene.duration}
                    onChange={(e) => updateScene(selectedScene.id, 'duration', Number(e.target.value))}
                    style={{ width: '100%' }} />
                </div>

                {/* 배경색 + 텍스트 효과 + 크기 */}
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: '#555', fontSize: 10, marginBottom: 5 }}>🎨 배경색</div>
                    <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                      {BG_COLORS.map((c) => (
                        <div key={c} onClick={() => updateScene(selectedScene.id, 'bgValue', c)}
                          style={{ width: 22, height: 22, borderRadius: 6, background: c, border: `2px solid ${selectedScene.bgValue === c ? '#fff' : 'transparent'}`, cursor: 'pointer' }} />
                      ))}
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: '#555', fontSize: 10, marginBottom: 5 }}>✨ 텍스트 효과</div>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {TEXT_EFFECTS.map((e) => (
                        <span key={e} onClick={() => updateScene(selectedScene.id, 'textEffect', e)}
                          style={{ cursor: 'pointer', background: selectedScene.textEffect === e ? `${selectedScene.color}33` : 'rgba(255,255,255,0.04)', border: `1px solid ${selectedScene.textEffect === e ? selectedScene.color : 'rgba(255,255,255,0.08)'}`, borderRadius: 20, padding: '2px 7px', fontSize: 9, color: selectedScene.textEffect === e ? selectedScene.color : '#555' }}>{e}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ color: '#555', fontSize: 10, marginBottom: 5 }}>📏 텍스트 크기</div>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {TEXT_SIZES.map((s) => (
                        <span key={s} onClick={() => updateScene(selectedScene.id, 'textSize', s)}
                          style={{ cursor: 'pointer', background: selectedScene.textSize === s ? `${selectedScene.color}33` : 'rgba(255,255,255,0.04)', border: `1px solid ${selectedScene.textSize === s ? selectedScene.color : 'rgba(255,255,255,0.08)'}`, borderRadius: 6, padding: '3px 8px', fontSize: 10, color: selectedScene.textSize === s ? selectedScene.color : '#555' }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* CapCut 내보내기 가이드 */}
              <div style={{ ...glass, padding: 16, marginTop: 12, border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ color: '#aaa', fontSize: 11, fontWeight: 700, marginBottom: 10 }}>🎞️ 영상 제작 도구 바로가기</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {[
                    { name: 'CapCut (추천)', url: 'https://www.capcut.com', color: '#7c3aed', desc: '무료 · AI 자막 자동' },
                    { name: 'VLLO',          url: 'https://vllo.io',        color: '#06b6d4', desc: '모바일 최적화' },
                    { name: 'Canva Video',   url: 'https://canva.com',      color: '#10b981', desc: '템플릿 기반' },
                  ].map((tool) => (
                    <a key={tool.name} href={tool.url} target="_blank" rel="noreferrer"
                      style={{ flex: 1, minWidth: 120, display: 'block', background: `${tool.color}12`, border: `1px solid ${tool.color}33`, borderRadius: 10, padding: '10px 12px', textDecoration: 'none' }}>
                      <div style={{ color: tool.color, fontSize: 11, fontWeight: 700 }}>{tool.name}</div>
                      <div style={{ color: '#444', fontSize: 9, marginTop: 2 }}>{tool.desc}</div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ════════════════ 썸네일 탭 ════════════════ */}
      {tab === 'thumbnail' && (
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 260 }}>
            <div style={{ ...glass, padding: 20 }}>
              <div style={{ color: '#aaa', fontSize: 10, marginBottom: 12 }}>🖼️ 썸네일 텍스트 설정</div>

              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                {THUMBNAIL_PRESETS.map((p, i) => (
                  <button key={i} onClick={() => setThumbPreset(i)}
                    style={{ ...btn(thumbPreset === i ? p.accent : '#333'), padding: '6px 12px', fontSize: 11 }}>
                    {p.label}
                  </button>
                ))}
              </div>

              <div style={{ marginBottom: 12 }}>
                <div style={{ color: '#555', fontSize: 10, marginBottom: 5 }}>상단 문구</div>
                <input value={THUMBNAIL_PRESETS[thumbPreset].top} readOnly
                  style={{ ...inp, width: '100%', boxSizing: 'border-box', marginBottom: 6 }} />
                <div style={{ color: '#555', fontSize: 10, marginBottom: 5 }}>하단 제품명</div>
                <input value={thumbProduct} onChange={(e) => setThumbProduct(e.target.value)}
                  style={{ ...inp, width: '100%', boxSizing: 'border-box' }} />
              </div>

              <div style={{ ...glass, padding: 12, border: '1px solid rgba(245,158,11,0.2)', background: 'rgba(245,158,11,0.05)' }}>
                <div style={{ color: '#fbbf24', fontSize: 11, fontWeight: 700, marginBottom: 6 }}>💡 썸네일 제작 팁</div>
                <div style={{ color: '#666', fontSize: 11, lineHeight: 1.7 }}>
                  • 가장 눈에 띄는 색상 대비 사용<br />
                  • 텍스트는 3줄 이내, 굵게<br />
                  • 제품 사진은 우측 배치<br />
                  • Canva / 미리캔버스에서 쉽게 제작
                </div>
              </div>
            </div>
          </div>

          {/* 썸네일 미리보기 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
            <div style={{ color: '#555', fontSize: 10 }}>📱 썸네일 미리보기</div>
            <div style={{ width: 162, height: 288, background: THUMBNAIL_PRESETS[thumbPreset].bg, borderRadius: 16, border: '2px solid rgba(255,255,255,0.12)', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, padding: 16, position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 70% 30%, ${THUMBNAIL_PRESETS[thumbPreset].accent}33, transparent 60%)` }} />
              <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <div style={{ color: THUMBNAIL_PRESETS[thumbPreset].accent, fontSize: 18, fontWeight: 900, letterSpacing: '-0.5px', lineHeight: 1.2, marginBottom: 6 }}>
                  {THUMBNAIL_PRESETS[thumbPreset].top}
                </div>
                <div style={{ color: '#fff', fontSize: 13, fontWeight: 900, lineHeight: 1.3 }}>
                  {thumbProduct}
                </div>
                <div style={{ color: THUMBNAIL_PRESETS[thumbPreset].accent, fontSize: 10, marginTop: 8 }}>
                  {THUMBNAIL_PRESETS[thumbPreset].bottom}
                </div>
              </div>
            </div>
            <a href="https://www.canva.com/ko_kr/create/thumbnails/youtube-shorts/" target="_blank" rel="noreferrer"
              style={{ ...btn('#7c3aed'), padding: '9px 16px', fontSize: 11, textDecoration: 'none', display: 'block', textAlign: 'center' }}>
              🎨 Canva에서 제작하기
            </a>
          </div>
        </div>
      )}

      {/* ════════════════ BGM 탭 ════════════════ */}
      {tab === 'bgm' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ color: '#555', fontSize: 11, marginBottom: 2 }}>🎵 배경음악 스타일 선택 — 제품 분위기에 맞는 BGM을 골라주세요</div>
          {BGM_LIST.map((b) => (
            <div key={b.id} onClick={() => setBgm(b.id)}
              style={{ ...glass, padding: '14px 18px', cursor: 'pointer', border: `1px solid ${bgm === b.id ? b.color : 'rgba(255,255,255,0.06)'}`, background: bgm === b.id ? `${b.color}12` : '', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.2s' }}>
              <div>
                <div style={{ color: bgm === b.id ? b.color : '#ccc', fontSize: 13, fontWeight: 700 }}>{b.label}</div>
                <div style={{ color: '#555', fontSize: 11, marginTop: 2 }}>{b.desc}</div>
              </div>
              <div style={{ width: 22, height: 22, borderRadius: '50%', border: `2px solid ${bgm === b.id ? b.color : 'rgba(255,255,255,0.15)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {bgm === b.id && <div style={{ width: 10, height: 10, borderRadius: '50%', background: b.color }} />}
              </div>
            </div>
          ))}
          <div style={{ ...glass, padding: 14, border: '1px solid rgba(255,255,255,0.06)', marginTop: 6 }}>
            <div style={{ color: '#aaa', fontSize: 11, fontWeight: 700, marginBottom: 8 }}>🎧 무료 BGM 소스</div>
            {[
              { name: 'YouTube 오디오 보관함', url: 'https://studio.youtube.com/channel/UC/music', desc: '유튜브 공식 무료 음원' },
              { name: 'Pixabay Music',         url: 'https://pixabay.com/music/',                 desc: '상업적 사용 가능' },
              { name: 'Freesound',             url: 'https://freesound.org',                      desc: 'CC 라이선스 음원' },
            ].map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer"
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', textDecoration: 'none' }}>
                <div style={{ color: '#ccc', fontSize: 12 }}>{s.name}</div>
                <div style={{ color: '#555', fontSize: 10 }}>{s.desc}</div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* ════════════════ 체크리스트 탭 ════════════════ */}
      {tab === 'checklist' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ color: '#aaa', fontSize: 12 }}>업로드 전 최종 체크리스트</div>
            <div style={{ color: completedCount === checklist.length ? '#10b981' : '#f59e0b', fontSize: 12, fontWeight: 700 }}>
              {completedCount}/{checklist.length} 완료
            </div>
          </div>
          {/* 진행 바 */}
          <div style={{ height: 4, background: 'rgba(255,255,255,0.07)', borderRadius: 2 }}>
            <div style={{ height: '100%', width: `${(completedCount / checklist.length) * 100}%`, background: 'linear-gradient(90deg,#7c3aed,#10b981)', borderRadius: 2, transition: 'width 0.4s' }} />
          </div>

          {checklist.map((c, i) => (
            <div key={c.id} onClick={() => toggleCheck(c.id)}
              style={{ ...glass, padding: '14px 16px', cursor: 'pointer', border: `1px solid ${c.done ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.06)'}`, background: c.done ? 'rgba(16,185,129,0.04)' : '', display: 'flex', alignItems: 'center', gap: 14, transition: 'all 0.2s' }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${c.done ? '#10b981' : 'rgba(255,255,255,0.15)'}`, background: c.done ? 'rgba(16,185,129,0.2)' : '', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {c.done && <span style={{ color: '#10b981', fontSize: 12 }}>✓</span>}
              </div>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 9, color: '#444', marginRight: 6 }}>{i + 1}</span>
                <span style={{ color: c.done ? '#34d399' : '#ccc', fontSize: 12, textDecoration: c.done ? 'line-through' : 'none' }}>{c.label}</span>
              </div>
            </div>
          ))}

          {completedCount === checklist.length && (
            <div style={{ ...glass, padding: 20, border: '1px solid rgba(16,185,129,0.4)', background: 'rgba(16,185,129,0.06)', textAlign: 'center' }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>🚀</div>
              <div style={{ color: '#34d399', fontSize: 15, fontWeight: 800, marginBottom: 4 }}>업로드 준비 완료!</div>
              <div style={{ color: '#555', fontSize: 12 }}>모든 체크리스트를 완료했습니다. 지금 바로 업로드하세요!</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
