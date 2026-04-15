import { useState, useEffect } from 'react';
import { glass, btn, inp } from '../styles/globals';
import { Spinner } from './ui/Common';
import { useWorkflow } from '../context/WorkflowContext';
import WorkflowBanner from './WorkflowBanner';

const STYLES = ['문제해결형', '호기심자극형', '전문가추천형', '충격반전형', 'FOMO형'];

export default function ScriptGenerator() {
  const { workflow, sendToNext } = useWorkflow();
  const [product,  setProduct]  = useState('');
  const [style,    setStyle]    = useState('문제해결형');
  const [platform, setPlatform] = useState('YouTube');
  const [loading,  setLoading]  = useState(false);
  const [script,   setScript]   = useState('');

  // 아이템 분석에서 전달된 제품명 자동 입력
  useEffect(() => {
    if (workflow.analyzedItem?.productName && !product) {
      setProduct(workflow.analyzedItem.productName);
      // 분석에서 전달된 플랫폼도 적용
      if (workflow.selectedChannel?.platform) {
        const p = workflow.selectedChannel.platform;
        if (['YouTube','Instagram','TikTok'].includes(p)) setPlatform(p);
      }
    }
  }, [workflow.analyzedItem]);

  const generate = async () => {
    if (!product.trim()) return;
    setLoading(true); setScript('');
    await new Promise((r) => setTimeout(r, 1800));

    // 아이템 분석 결과의 훅 아이디어 활용
    const hookIdeas = workflow.analyzedItem?.hookIdeas || [];
    const firstHook = hookIdeas[0] || `"${product}? 3년 동안 비싼 걸 사왔는데... 이게 더 좋습니다."`;

    const templates = {
      '문제해결형': `[훅] ⚡\n${firstHook}\n\n[문제 제기] 😤\n여러분, 혹시 이런 경험 있으신가요?\n비싼 제품 샀는데 기대에 못 미치거나\n사용법이 너무 복잡해서 포기한 적 있으시죠?\n\n[해결책] ✨\n그런데 이 ${product}, 정말 다릅니다.\n첫째, 누구나 바로 사용 가능\n둘째, 가격 대비 성능이 압도적\n셋째, 실제 사용자 후기 4.8점 이상\n\n[사회적 증거] 🌟\n지난주에만 10만 명이 구매했습니다.\n"이거 없이는 못 살겠어요" 댓글이 쏟아지는 중!\n\n[CTA] 🛒\n지금 바로 링크 클릭! 오늘만 특가 진행 중\n수량 한정이니 서두르세요! 👆👆👆`,

      '호기심자극형': `[훅] 🤔\n"이걸 아직도 모르신다고요? ${product}의 숨겨진 기능"\n\n[호기심 자극] 💭\n대부분의 사람들이 ${product}의 진짜 실력을\n절반도 활용 못 하고 있습니다.\n오늘 공개하는 이 방법, 제조사도 숨기고 싶은 비밀입니다.\n\n[핵심 공개] 🔓\n바로 이겁니다. (데모 시연)\n어떠세요? 믿기지 않으시죠?\n근데 이게 다가 아닙니다!\n이 기능까지 쓰면 정말... (영상 보여주기)\n\n[사회적 증거] 📈\n이 방법 알고 나서 구매 후기만 5천 개 넘었어요.\n\n[CTA] 🔗\n링크는 설명란에! 지금 확인하세요 👇`,

      '전문가추천형': `[훅] 🎓\n"${product} 전문가로 10년째 일하는 제가 추천드립니다"\n\n[전문성 확립] 💼\n저는 이 분야에서 수백 개 제품을 테스트해봤습니다.\n솔직히 말씀드리면, 대부분은 돈 낭비입니다.\n하지만 이 ${product}만큼은 다릅니다.\n\n[검증된 근거] 📊\n실제 테스트 결과를 보여드리겠습니다.\n(시연)\n수치가 이렇게 나왔습니다. 놀랍지 않나요?\n\n[CTA] ✅\n설명란 링크에서 최저가로 구매하세요! 👇`,

      '충격반전형': `[훅] 😱\n"저 처음엔 이 ${product} 완전 쓰레기라고 생각했어요..."\n\n[반전 설정] 🔄\n솔직히 처음 받았을 때 실망했습니다.\n근데 실제로 써보니까... 완전히 달랐어요.\n\n[반전 공개] ✨\n이 기능 보시면 입이 딱 벌어집니다.\n(시연 장면)\n와... 이게 실화라고요?\n\n[결론] 🏆\n제가 틀렸습니다. 이건 진짜 명품입니다.\n\n[CTA] 💫\n저처럼 후회하지 마시고 지금 링크 클릭! 👆`,

      'FOMO형': `[훅] ⏰\n"이거 오늘 자정에 특가 끝납니다 — ${product}"\n\n[긴박감 조성] 🚨\n지금 이 순간에도 품절되고 있습니다.\n어제 5천 개 팔렸고 오늘 재고 2천 개 남았어요.\n\n[가치 증명] 💎\n정가 ₩150,000인데 오늘만 ₩39,000!\n리뷰 보면 다들 "이 가격에 이 품질?" 난리입니다.\n\n[사회적 증거] 👥\n주변 지인들 다 샀는데 저만 없으면 안되잖아요.\n\n[CTA] 🔥\n지금 당장 링크 클릭! 오늘 자정 종료! 👇`,
    };

    const tpl = templates[style] || templates['문제해결형'];
    setScript(tpl.replace(/YouTube|Instagram|TikTok/g, platform));
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <WorkflowBanner currentTab="script" />

      {/* 아이템 분석 연결 알림 */}
      {workflow.analyzedItem && (
        <div style={{ ...glass, padding: '12px 18px', border: '1px solid rgba(124,58,237,0.3)', display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(124,58,237,0.06)' }}>
          <span style={{ fontSize: 18 }}>🔗</span>
          <div style={{ flex: 1 }}>
            <div style={{ color: '#a78bfa', fontSize: 12, fontWeight: 700 }}>아이템 분석 데이터 연결됨</div>
            <div style={{ color: '#555', fontSize: 11 }}>
              <strong style={{ color: '#aaa' }}>{workflow.analyzedItem.productName}</strong> (바이럴 점수 <strong style={{ color: '#f59e0b' }}>{workflow.analyzedItem.viralPotential}</strong>)의 분석 결과가 적용됩니다.
            </div>
          </div>
          {workflow.analyzedItem.hookIdeas?.[0] && (
            <div style={{ background: 'rgba(124,58,237,0.1)', borderRadius: 8, padding: '6px 10px', maxWidth: 200 }}>
              <div style={{ color: '#555', fontSize: 9, marginBottom: 2 }}>AI 추천 훅 자동 적용</div>
              <div style={{ color: '#a78bfa', fontSize: 10, lineHeight: 1.4 }}>{workflow.analyzedItem.hookIdeas[0].slice(0, 40)}...</div>
            </div>
          )}
        </div>
      )}

      <div style={{ ...glass, padding: 22 }}>
        <div style={{ color: '#ccc', fontSize: 13, fontWeight: 600, marginBottom: 14 }}>📝 AI 판매 대본 생성기</div>
        <input id="input-product" value={product} onChange={(e) => setProduct(e.target.value)}
          placeholder="제품명 입력" style={{ ...inp, width: '100%', marginBottom: 14, boxSizing: 'border-box' }} />
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
          <div>
            <div style={{ color: '#555', fontSize: 10, marginBottom: 6 }}>스타일</div>
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
              {STYLES.map((s) => (
                <span key={s} onClick={() => setStyle(s)} style={{ cursor: 'pointer', background: style === s ? 'rgba(124,58,237,0.25)' : 'rgba(255,255,255,0.04)', border: `1px solid ${style === s ? '#7c3aed' : 'rgba(255,255,255,0.08)'}`, borderRadius: 20, padding: '4px 10px', fontSize: 11, color: style === s ? '#a78bfa' : '#666', transition: 'all 0.2s' }}>{s}</span>
              ))}
            </div>
          </div>
          <div>
            <div style={{ color: '#555', fontSize: 10, marginBottom: 6 }}>플랫폼</div>
            <div style={{ display: 'flex', gap: 5 }}>
              {['YouTube', 'Instagram', 'TikTok'].map((p) => (
                <span key={p} onClick={() => setPlatform(p)} style={{ cursor: 'pointer', background: platform === p ? 'rgba(6,182,212,0.2)' : 'rgba(255,255,255,0.04)', border: `1px solid ${platform === p ? '#06b6d4' : 'rgba(255,255,255,0.08)'}`, borderRadius: 20, padding: '4px 10px', fontSize: 11, color: platform === p ? '#67e8f9' : '#666', transition: 'all 0.2s' }}>{p}</span>
              ))}
            </div>
          </div>
        </div>
        <button id="btn-generate" onClick={generate} style={{ ...btn(), width: '100%', padding: 12 }}>{loading ? '✍️ 작성 중...' : '⚡ 판매 대본 즉시 생성'}</button>
      </div>

      {loading && <div style={{ ...glass, padding: 24, display: 'flex', alignItems: 'center', gap: 12 }}><Spinner /><span style={{ color: '#aaa', fontSize: 13 }}>최적화된 판매 대본 생성 중...</span></div>}

      {script && !loading && (
        <>
          <div style={{ ...glass, padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ color: '#ccc', fontSize: 13, fontWeight: 600 }}>✅ 생성된 대본</span>
              <button onClick={() => navigator.clipboard?.writeText(script)} style={{ ...btn('#10b981'), padding: '6px 12px', fontSize: 11 }}>📋 복사</button>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 12, padding: 18, color: '#e2e8f0', fontSize: 13, lineHeight: 2, whiteSpace: 'pre-wrap', maxHeight: 380, overflowY: 'auto', fontFamily: "'Noto Sans KR',sans-serif" }}>{script}</div>
          </div>

          {/* ── 워크플로우 전달 버튼 ── */}
          <div style={{ ...glass, padding: '14px 18px', border: '1px solid rgba(6,182,212,0.3)', background: 'rgba(6,182,212,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ color: '#67e8f9', fontSize: 12, fontWeight: 700 }}>🔗 다음 단계: 음성 스튜디오</div>
              <div style={{ color: '#555', fontSize: 11, marginTop: 2 }}>생성된 대본이 음성 최적화 스튜디오에 자동으로 입력됩니다</div>
            </div>
            <button
              id="btn-send-to-voice"
              onClick={() => sendToNext('generatedScript', script, 'voice')}
              style={{ ...btn('#06b6d4'), padding: '10px 20px', fontSize: 12 }}>
              🎙️ 음성 스튜디오로 전달 →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
