import { useState } from 'react';
import { glass, btn, inp } from '../styles/globals';
import { Spinner } from './ui/Common';

const STYLES = ['문제해결형', '호기심자극형', '전문가추천형', '충격반전형', 'FOMO형'];

export default function ScriptGenerator() {
  const [product,  setProduct]  = useState('');
  const [style,    setStyle]    = useState('문제해결형');
  const [platform, setPlatform] = useState('YouTube');
  const [loading,  setLoading]  = useState(false);
  const [script,   setScript]   = useState('');

  const generate = async () => {
    if (!product.trim()) return;
    setLoading(true); setScript('');
    await new Promise((r) => setTimeout(r, 1800));

    const templates = {
      '문제해결형': `[훅] ⚡
"${product}? 3년 동안 비싼 걸 사왔는데... 이게 더 좋습니다."

[문제 제기] 😤
여러분, 혹시 이런 경험 있으신가요?
비싼 제품 샀는데 기대에 못 미치거나
사용법이 너무 복잡해서 포기한 적 있으시죠?

[해결책] ✨
그런데 이 ${product}, 정말 다릅니다.
첫째, 누구나 바로 사용 가능
둘째, 가격 대비 성능이 압도적
셋째, 실제 사용자 후기 4.8점 이상

[사회적 증거] 🌟
지난주에만 10만 명이 구매했습니다.
"이거 없이는 못 살겠어요" 댓글이 쏟아지는 중!

[CTA] 🛒
지금 바로 링크 클릭! 오늘만 특가 진행 중
수량 한정이니 서두르세요! 👆👆👆`,
      '호기심자극형': `[훅] 🤔
"이걸 아직도 모르신다고요? ${product}의 숨겨진 기능"

[호기심 자극] 💭
대부분의 사람들이 ${product}의 진짜 실력을
절반도 활용 못 하고 있습니다.
오늘 공개하는 이 방법, 제조사도 숨기고 싶은 비밀입니다.

[핵심 공개] 🔓
바로 이겁니다. (데모 시연)
어떠세요? 믿기지 않으시죠?
근데 이게 다가 아닙니다!
이 기능까지 쓰면 정말... (영상 보여주기)

[사회적 증거] 📈
이 방법 알고 나서 구매 후기만 5천 개 넘었어요.

[CTA] 🔗
링크는 설명란에! 지금 확인하세요 👇`,
    };

    const tpl = templates[style] || templates['문제해결형'];
    setScript(tpl.replace(/YouTube|Instagram|TikTok/g, platform));
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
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
        <div style={{ ...glass, padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span style={{ color: '#ccc', fontSize: 13, fontWeight: 600 }}>✅ 생성된 대본</span>
            <button onClick={() => navigator.clipboard?.writeText(script)} style={{ ...btn('#10b981'), padding: '6px 12px', fontSize: 11 }}>📋 복사</button>
          </div>
          <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 12, padding: 18, color: '#e2e8f0', fontSize: 13, lineHeight: 2, whiteSpace: 'pre-wrap', maxHeight: 380, overflowY: 'auto', fontFamily: "'Noto Sans KR',sans-serif" }}>{script}</div>
        </div>
      )}
    </div>
  );
}
