import { useState, useEffect } from 'react';
import { glass, btn, inp } from '../styles/globals';
import { Spinner } from './ui/Common';
import { useWorkflow } from '../context/WorkflowContext';
import WorkflowBanner from './WorkflowBanner';

export default function VoiceStudio() {
  const { workflow, sendToNext } = useWorkflow();
  const [text,     setText]     = useState('');
  const [loading,  setLoading]  = useState(false);
  const [result,   setResult]   = useState(null);
  const [speed,    setSpeed]    = useState(1.0);
  const [emotion,  setEmotion]  = useState('신나는');

  // 대본 생성에서 전달된 스크립트 자동 입력
  useEffect(() => {
    if (workflow.generatedScript && !text) {
      setText(workflow.generatedScript);
    }
  }, [workflow.generatedScript]);

  const analyze = async () => {
    if (!text.trim()) return;
    setLoading(true); setResult(null);
    await new Promise((r) => setTimeout(r, 1400));
    const wc = text.trim().split(/\s+/).length;
    const dur = Math.round(wc / (speed * 3.5));
    setResult({
      wordCount:     wc,
      estimatedDur:  `${dur}초`,
      recommendedTTS:'타입캐스트 — 채희 (밝고 신뢰감)',
      hookStrength:  Math.round(75 + Math.random() * 23),
      emotionMatch:  Math.round(80 + Math.random() * 18),
      pacingScore:   Math.round(70 + Math.random() * 28),
      tips: [
        '훅 첫 3초: 강조 표현 + 짧은 문장 유지',
        '중반부: 1.15배속으로 설정해 집중도 유지',
        '클로징 CTA: 0.9배속으로 천천히 명확하게',
        `${emotion} 감정톤은 제품 특성과 잘 어울립니다`,
      ],
    });
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <WorkflowBanner currentTab="voice" />

      {/* 대본 연결 알림 */}
      {workflow.generatedScript && (
        <div style={{ ...glass, padding: '12px 18px', border: '1px solid rgba(6,182,212,0.3)', display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(6,182,212,0.05)' }}>
          <span style={{ fontSize: 18 }}>🔗</span>
          <div>
            <div style={{ color: '#67e8f9', fontSize: 12, fontWeight: 700 }}>대본이 자동 입력됨</div>
            <div style={{ color: '#555', fontSize: 11 }}>대본 생성기에서 작성된 스크립트가 아래 분석창에 적용되었습니다.</div>
          </div>
        </div>
      )}

      <div style={{ ...glass, padding: 22 }}>
        <div style={{ color: '#ccc', fontSize: 13, fontWeight: 600, marginBottom: 14 }}>🎙️ AI 음성 최적화 스튜디오</div>
        <textarea id="input-script" value={text} onChange={(e) => setText(e.target.value)}
          placeholder="대본을 입력하거나 이전 단계에서 전달받으세요..."
          style={{ ...inp, width: '100%', minHeight: 140, boxSizing: 'border-box', resize: 'vertical', lineHeight: 1.7 }} />

        <div style={{ display: 'flex', gap: 12, marginTop: 14, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 140 }}>
            <div style={{ color: '#555', fontSize: 10, marginBottom: 6 }}>재생 속도</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {[0.9, 1.0, 1.1, 1.15].map((s) => (
                <span key={s} onClick={() => setSpeed(s)} style={{ cursor: 'pointer', background: speed === s ? 'rgba(6,182,212,0.2)' : 'rgba(255,255,255,0.04)', border: `1px solid ${speed === s ? '#06b6d4' : 'rgba(255,255,255,0.08)'}`, borderRadius: 20, padding: '3px 9px', fontSize: 11, color: speed === s ? '#67e8f9' : '#666' }}>{s}x</span>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, minWidth: 140 }}>
            <div style={{ color: '#555', fontSize: 10, marginBottom: 6 }}>감정 톤</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['신나는', '차분한', '긴박한', '친근한'].map((e) => (
                <span key={e} onClick={() => setEmotion(e)} style={{ cursor: 'pointer', background: emotion === e ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.04)', border: `1px solid ${emotion === e ? '#7c3aed' : 'rgba(255,255,255,0.08)'}`, borderRadius: 20, padding: '3px 9px', fontSize: 11, color: emotion === e ? '#a78bfa' : '#666' }}>{e}</span>
              ))}
            </div>
          </div>
        </div>

        <button id="btn-voice-analyze" onClick={analyze} style={{ ...btn(), width: '100%', marginTop: 14, padding: 12 }}>
          {loading ? '분석 중...' : '⚡ 음성 최적화 분석'}
        </button>
      </div>

      {loading && <div style={{ ...glass, padding: 24, display: 'flex', alignItems: 'center', gap: 12 }}><Spinner /><span style={{ color: '#aaa', fontSize: 13 }}>음성 최적화 분석 중...</span></div>}

      {result && !loading && (
        <>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <div style={{ ...glass, padding: 22, flex: 1, minWidth: 200 }}>
              <div style={{ color: '#aaa', fontSize: 10, marginBottom: 12 }}>📊 분석 결과</div>
              {[
                { label: '단어 수',       val: `${result.wordCount}단어` },
                { label: '예상 길이',      val: result.estimatedDur,   c: '#10b981' },
                { label: '추천 TTS',       val: result.recommendedTTS, c: '#a78bfa' },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: 12 }}>
                  <span style={{ color: '#555' }}>{r.label}</span>
                  <span style={{ color: r.c || '#ccc', fontWeight: 600 }}>{r.val}</span>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
                {[
                  { label: '훅 강도', val: result.hookStrength, c: '#f59e0b' },
                  { label: '감정 일치', val: result.emotionMatch, c: '#10b981' },
                  { label: '리듬 점수', val: result.pacingScore, c: '#06b6d4' },
                ].map((m, i) => (
                  <div key={i} style={{ flex: 1, minWidth: 80, background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: '12px 10px', textAlign: 'center' }}>
                    <div style={{ color: m.c, fontSize: 20, fontWeight: 900 }}>{m.val}</div>
                    <div style={{ color: '#444', fontSize: 9, marginTop: 2 }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ ...glass, padding: 22, flex: 1, minWidth: 200 }}>
              <div style={{ color: '#aaa', fontSize: 10, marginBottom: 12 }}>💡 최적화 팁</div>
              {(result.tips || []).map((tip, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <span style={{ color: '#7c3aed', fontSize: 11 }}>✦</span>
                  <span style={{ color: '#ccc', fontSize: 12, lineHeight: 1.5 }}>{tip}</span>
                </div>
              ))}
              <div style={{ marginTop: 14, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 10, padding: 12 }}>
                <div style={{ color: '#34d399', fontSize: 11, fontWeight: 700, marginBottom: 4 }}>🔊 추천 TTS 도구</div>
                <div style={{ color: '#ccc', fontSize: 11, lineHeight: 1.6 }}>타입캐스트 · 클로바더빙 · ElevenLabs<br />설명란 링크에서 바로 시작하세요</div>
              </div>
            </div>
          </div>

          {/* ── 워크플로우 전달 버튼 ── */}
          <div style={{ ...glass, padding: '14px 18px', border: '1px solid rgba(245,158,11,0.3)', background: 'rgba(245,158,11,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ color: '#fbbf24', fontSize: 12, fontWeight: 700 }}>🔗 다음 단계: 플랫폼 전략</div>
              <div style={{ color: '#555', fontSize: 11, marginTop: 2 }}>콘텐츠 정보가 플랫폼 전략 수립에 자동 반영됩니다</div>
            </div>
            <button
              id="btn-send-to-strategy"
              onClick={() => sendToNext('voiceResult', { ...result, scriptText: text }, 'strategy')}
              style={{ ...btn('#f59e0b'), padding: '10px 20px', fontSize: 12 }}>
              🎯 플랫폼 전략으로 전달 →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
