import { useState, useEffect } from 'react';
import { glass, btn, inp } from '../styles/globals';
import { Spinner } from './ui/Common';
import { useWorkflow } from '../context/WorkflowContext';
import WorkflowBanner from './WorkflowBanner';

export default function ItemAnalysis() {
  const { workflow, sendToNext } = useWorkflow();
  const [kw,     setKw]     = useState('');
  const [loading,setLoading]= useState(false);
  const [result, setResult] = useState(null);

  // 소싱에서 전달된 채널 데이터가 있으면 자동으로 제품명 채우기
  useEffect(() => {
    if (workflow.selectedChannel?.topProduct && !kw) {
      setKw(workflow.selectedChannel.topProduct);
    }
  }, [workflow.selectedChannel]);

  const run = async () => {
    if (!kw.trim()) return;
    setLoading(true); setResult(null);
    await new Promise((r) => setTimeout(r, 1600));
    const viralScore = Math.round(70 + Math.random() * 28);
    const estRev = `₩${(Math.random() * 20 + 5).toFixed(1)}M / 월`;
    setResult({
      productName: kw,
      category: '전자기기/생활용품',
      targetAudience: '20~40대 실용적 소비자, 주부, 직장인',
      viralPotential: viralScore,
      commissionRate: Math.random() > 0.5 ? '13% (알리익스프레스)' : '6.7% (쿠팡 파트너스)',
      estimatedRevenue: estRev,
      storytellingAngle: `"${kw}을(를) 처음 봤을 때 믿기지 않았습니다" — 문제-해결형 스토리텔링으로 공감대를 형성한 뒤, 제품의 핵심 기능을 시연하는 방식이 가장 효과적입니다.`,
      hookIdeas: [
        `이걸 3년 동안 몰랐다고? ${kw} 충격 실화`,
        `${kw} 사기 전에 이 영상 꼭 보세요 (진심)`,
        `세상에 이런 ${kw}가 있었어? 나만 몰랐나`,
      ],
      recommendation: `지금 바로 알리익스프레스에서 샘플 주문 후 타입캐스트 AI 음성으로 60초 영상을 제작하세요. YouTube 쇼핑 스티커 + 인스타 DM 자동화를 함께 설정하면 낙수 수익까지 극대화할 수 있습니다.`,
      tags: [kw, '쇼츠', '쇼핑', '바이럴'],
    });
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <WorkflowBanner currentTab="analysis" />

      {/* 소싱 데이터 수신 알림 */}
      {workflow.selectedChannel && (
        <div style={{ ...glass, padding: '12px 18px', border: '1px solid rgba(16,185,129,0.3)', display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(16,185,129,0.06)' }}>
          <span style={{ fontSize: 18 }}>🔗</span>
          <div>
            <div style={{ color: '#34d399', fontSize: 12, fontWeight: 700 }}>소싱 데이터 연결됨</div>
            <div style={{ color: '#555', fontSize: 11 }}>
              <strong style={{ color: '#aaa' }}>{workflow.selectedChannel.name}</strong>의 인기 상품 &ldquo;<strong style={{ color: '#a78bfa' }}>{workflow.selectedChannel.topProduct}</strong>&rdquo;이 자동 입력되었습니다.
            </div>
          </div>
        </div>
      )}

      <div style={{ ...glass, padding: 22 }}>
        <div style={{ color: '#ccc', fontSize: 13, fontWeight: 600, marginBottom: 14 }}>🔍 AI 아이템 바이럴 분석기</div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
          <input id="input-keyword" value={kw} onChange={(e) => setKw(e.target.value)}
            placeholder="제품명 입력 (예: 블루투스 이어폰, 미니 선풍기)"
            onKeyDown={(e) => e.key === 'Enter' && run()}
            style={{ ...inp, flex: 3, minWidth: 200 }} />
          <button id="btn-analyze" onClick={run} style={btn()}>{loading ? '분석 중...' : '⚡ AI 분석'}</button>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['블루투스 이어폰','휴대용 선풍기','무선 충전기','스마트 볼펜','미니 프로젝터','LED 마사지기'].map((t) => (
            <span key={t} onClick={() => setKw(t)} style={{ cursor: 'pointer', background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.25)', borderRadius: 20, padding: '3px 10px', fontSize: 11, color: '#a78bfa' }}>{t}</span>
          ))}
        </div>
      </div>

      {loading && <div style={{ ...glass, padding: 28, display: 'flex', alignItems: 'center', gap: 14 }}><Spinner /><span style={{ color: '#aaa', fontSize: 13 }}>바이럴 잠재력 분석 중...</span></div>}

      {result && !result.error && (
        <>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <div style={{ ...glass, padding: 22, flex: 1, minWidth: 250 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div>
                  <div style={{ color: '#fff', fontSize: 16, fontWeight: 700 }}>{result.productName}</div>
                  <div style={{ color: '#7c3aed', fontSize: 11, marginTop: 3 }}>{result.category}</div>
                </div>
                <div style={{ textAlign: 'center', background: 'rgba(124,58,237,0.15)', borderRadius: 14, padding: '10px 18px' }}>
                  <div style={{ color: '#7c3aed', fontSize: 24, fontWeight: 900 }}>{result.viralPotential}</div>
                  <div style={{ color: '#555', fontSize: 9 }}>바이럴 점수</div>
                </div>
              </div>
              <div style={{ height: 4, background: 'rgba(255,255,255,0.07)', borderRadius: 2, marginBottom: 16 }}>
                <div style={{ height: '100%', width: `${result.viralPotential}%`, background: 'linear-gradient(90deg,#7c3aed,#06b6d4)', borderRadius: 2 }} />
              </div>
              {[
                { label: '타겟층',     val: result.targetAudience,  c: '#ccc' },
                { label: '수수료율',   val: result.commissionRate,  c: '#10b981' },
                { label: '월 예상 수익',val: result.estimatedRevenue,c: '#f59e0b' },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ color: '#555', fontSize: 11 }}>{r.label}</span>
                  <span style={{ color: r.c, fontSize: 11, fontWeight: 600 }}>{r.val}</span>
                </div>
              ))}
            </div>
            <div style={{ ...glass, padding: 22, flex: 1, minWidth: 250 }}>
              <div style={{ color: '#aaa', fontSize: 10, marginBottom: 8 }}>🎯 스토리텔링 앵글</div>
              <div style={{ color: '#e2e8f0', fontSize: 12, lineHeight: 1.7, marginBottom: 14 }}>{result.storytellingAngle}</div>
              <div style={{ color: '#aaa', fontSize: 10, marginBottom: 8 }}>⚡ 훅 아이디어</div>
              {(result.hookIdeas || []).map((h, i) => (
                <div key={i} style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                  <span style={{ color: '#7c3aed', fontSize: 11 }}>#{i + 1}</span>
                  <span style={{ color: '#ccc', fontSize: 12 }}>{h}</span>
                </div>
              ))}
              <div style={{ color: '#aaa', fontSize: 10, marginBottom: 8, marginTop: 12 }}>📋 추천 전략</div>
              <div style={{ color: '#ccc', fontSize: 12, lineHeight: 1.6 }}>{result.recommendation}</div>
            </div>
          </div>

          {/* ── 워크플로우 전달 버튼 ── */}
          <div style={{ ...glass, padding: '14px 18px', border: '1px solid rgba(124,58,237,0.3)', background: 'rgba(124,58,237,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ color: '#a78bfa', fontSize: 12, fontWeight: 700 }}>🔗 다음 단계: 대본 생성</div>
              <div style={{ color: '#555', fontSize: 11, marginTop: 2 }}>분석된 제품명·훅 아이디어가 대본 생성기에 자동 입력됩니다</div>
            </div>
            <button
              id="btn-send-to-script"
              onClick={() => sendToNext('analyzedItem', result, 'script')}
              style={{ ...btn('#7c3aed'), padding: '10px 20px', fontSize: 12 }}>
              📝 대본 생성으로 전달 →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
