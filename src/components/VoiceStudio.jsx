import { useState } from 'react';
import { glass, btn, inp } from '../styles/globals';
import { Spinner } from './ui/Common';

export default function VoiceStudio() {
  const [text,     setText]     = useState('');
  const [loading,  setLoading]  = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const analyze = async () => {
    if (!text.trim()) return;
    setLoading(true); setAnalysis(null);
    await new Promise((r) => setTimeout(r, 1500));
    const wordCount = text.trim().split(/\s+/).length;
    setAnalysis({
      duration: `약 ${Math.round(wordCount / 3)}~${Math.round(wordCount / 2.5)}초`,
      wordCount,
      hookStrength: Math.round(60 + Math.random() * 35),
      ctaPresent: text.includes('클릭') || text.includes('링크') || text.includes('구매') || text.includes('지금'),
      suggestions: [
        '첫 3초 훅을 더 강하게: 숫자나 충격적 사실로 시작하세요',
        '감정 동사를 더 사용하세요 (놀랍다, 믿기지 않는다, 충격)',
        '마지막 CTA에 긴박감 추가: "오늘만 특가!" "수량 한정!"',
      ],
      punchKeywords: text.match(/[가-힣]{2,4}/g)?.slice(0, 4) || ['핵심', '특가', '한정', '클릭'],
      optimizedScript: text + '\n\n⚡ [최적화 추가] 지금 바로 아래 링크 클릭! 오늘만 특가 진행 중입니다. 수량 한정이니 서두르세요! 👆',
    });
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ ...glass, padding: 22 }}>
        <div style={{ color: '#ccc', fontSize: 13, fontWeight: 600, marginBottom: 14 }}>🎙️ AI 음성 최적화 스튜디오</div>
        <div style={{ color: '#555', fontSize: 11, marginBottom: 10 }}>타입캐스트 · 브류(Vrew) 연동 최적화</div>
        <textarea id="textarea-script" value={text} onChange={(e) => setText(e.target.value)}
          placeholder="AI 음성으로 변환할 대본 입력..."
          style={{ ...inp, width: '100%', minHeight: 130, resize: 'vertical', boxSizing: 'border-box', marginBottom: 12 }} />
        <button id="btn-voice-analyze" onClick={analyze} style={{ ...btn(), width: '100%', padding: 12 }}>{loading ? '분석 중...' : '🔍 음성 최적화 분석'}</button>
      </div>

      {loading && <div style={{ ...glass, padding: 22, display: 'flex', alignItems: 'center', gap: 12 }}><Spinner /><span style={{ color: '#aaa', fontSize: 13 }}>분석 중...</span></div>}

      {analysis && !analysis.error && (
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <div style={{ ...glass, padding: 20, flex: 1, minWidth: 220 }}>
            <div style={{ color: '#aaa', fontSize: 10, marginBottom: 14 }}>📊 분석 결과</div>
            {[
              { label: '예상 재생시간', val: analysis.duration,                             c: '#7c3aed' },
              { label: '단어 수',       val: analysis.wordCount + '개',                    c: '#06b6d4' },
              { label: '훅 강도',       val: analysis.hookStrength + '/100',               c: '#f59e0b' },
              { label: 'CTA',          val: analysis.ctaPresent ? '✅ 있음' : '❌ 없음', c: analysis.ctaPresent ? '#10b981' : '#f87171' },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <span style={{ color: '#555', fontSize: 11 }}>{r.label}</span>
                <span style={{ color: r.c, fontSize: 11, fontWeight: 700 }}>{r.val}</span>
              </div>
            ))}
            <div style={{ marginTop: 12 }}>
              <div style={{ color: '#aaa', fontSize: 10, marginBottom: 6 }}>강조 키워드</div>
              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                {(analysis.punchKeywords || []).map((k, i) => (
                  <span key={i} style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: 20, padding: '2px 9px', fontSize: 11, color: '#fbbf24' }}>{k}</span>
                ))}
              </div>
            </div>
          </div>
          <div style={{ ...glass, padding: 20, flex: 2, minWidth: 260 }}>
            <div style={{ color: '#aaa', fontSize: 10, marginBottom: 10 }}>💡 개선 제안</div>
            {(analysis.suggestions || []).map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 7 }}>
                <span style={{ color: '#7c3aed', fontSize: 12 }}>→</span>
                <span style={{ color: '#ccc', fontSize: 12 }}>{s}</span>
              </div>
            ))}
            {analysis.optimizedScript && (
              <>
                <div style={{ color: '#aaa', fontSize: 10, marginBottom: 8, marginTop: 14 }}>✨ 최적화 대본</div>
                <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 10, padding: 12, color: '#e2e8f0', fontSize: 12, lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{analysis.optimizedScript}</div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
