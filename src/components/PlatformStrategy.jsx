import { useState } from 'react';
import { glass, btn, inp } from '../styles/globals';
import { Spinner } from './ui/Common';

export default function PlatformStrategy() {
  const [topic,    setTopic]    = useState('');
  const [loading,  setLoading]  = useState(false);
  const [strategy, setStrategy] = useState(null);

  const run = async () => {
    if (!topic.trim()) return;
    setLoading(true); setStrategy(null);
    await new Promise((r) => setTimeout(r, 1700));
    setStrategy({
      youtube: {
        title: `[충격] ${topic} 이렇게 되는 거 아무도 몰랐다 (진짜임)`,
        hashtags: ['#shorts', `#${topic.replace(/\s/g,'')}`, '#쇼핑', '#꿀템', '#강추'],
        uploadTime: '목~금 오후 7~9시 (한국 기준)',
        stickers: [`${topic} 구매 링크`, '쿠팡 특가', '알리 직구'],
        tips: '첫 3초 훅 + 문제-해결 구조 유지. 쇼핑 스티커는 영상 중반부에 배치',
      },
      instagram: {
        caption: `✨ ${topic} 진짜 써보니까... 이건 꼭 알아야 해요!\n\n아래 링크 or DM에 "정보" 댓글 남기시면 바로 보내드려요 👇\n\n#꿀템 #쇼핑 #강추 #${topic.replace(/\s/g,'')}`,
        commentKeyword: '정보',
        hashtags: [`#${topic.replace(/\s/g,'')}`, '#꿀템추천', '#쇼핑하울', '#인스타그램쇼핑'],
        tips: 'DM 자동화 설정 필수. 댓글 키워드 → 자동 링크 발송으로 전환율 3배 상승',
      },
      crossPlatform: {
        repurposeStrategy: 'YouTube 원본(60초) → Instagram 세로편집(30초) → TikTok 클립(15초) 순으로 재활용. 자막만 다르게 하면 3채널 동시 운영 가능',
        timingSchedule: 'YouTube 목요일 저녁 7시 → Instagram 금요일 오전 11시 → TikTok 금요일 오후 6시',
        expectedROI: '+340%',
      },
    });
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ ...glass, padding: 22 }}>
        <div style={{ color: '#ccc', fontSize: 13, fontWeight: 600, marginBottom: 14 }}>🚀 멀티플랫폼 확장 전략</div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input id="input-topic" value={topic} onChange={(e) => setTopic(e.target.value)}
            placeholder="제품/주제 입력" style={{ ...inp, flex: 3, minWidth: 200 }}
            onKeyDown={(e) => e.key === 'Enter' && run()} />
          <button id="btn-strategy" onClick={run} style={btn('#10b981')}>{loading ? '생성 중...' : '🚀 전략 생성'}</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {[
          { label: '쿠팡 파트너스',     rate: '6.7~7%',    desc: '낙수 효과 +40%',        c: '#7c3aed' },
          { label: '알리익스프레스',    rate: '13%',        desc: '유튜브 직접 협업',       c: '#ec4899' },
          { label: '인스타 DM 자동화', rate: '구독 0부터', desc: '키워드→자동 DM',          c: '#06b6d4' },
        ].map((r, i) => (
          <div key={i} style={{ ...glass, padding: 18, flex: 1, minWidth: 160, border: `1px solid ${r.c}33` }}>
            <div style={{ color: r.c, fontSize: 11, fontWeight: 700, marginBottom: 6 }}>{r.label}</div>
            <div style={{ color: '#fff', fontSize: 20, fontWeight: 900 }}>{r.rate}</div>
            <div style={{ color: '#555', fontSize: 11, marginTop: 4 }}>{r.desc}</div>
          </div>
        ))}
      </div>

      {loading && <div style={{ ...glass, padding: 22, display: 'flex', alignItems: 'center', gap: 12 }}><Spinner /><span style={{ color: '#aaa', fontSize: 13 }}>전략 생성 중...</span></div>}

      {strategy && !strategy.error && (
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          {[
            { icon: '▶️', title: 'YouTube', color: '#7c3aed', data: strategy.youtube,   fields: ['title', 'uploadTime', 'tips'] },
            { icon: '📸', title: 'Instagram',color: '#ec4899', data: strategy.instagram, fields: ['caption', 'commentKeyword', 'tips'] },
          ].map((p, i) => (
            <div key={i} style={{ ...glass, padding: 20, flex: 1, minWidth: 240, border: `1px solid ${p.color}33` }}>
              <div style={{ color: p.color, fontWeight: 700, fontSize: 13, marginBottom: 14 }}>{p.icon} {p.title} 전략</div>
              {p.fields.map((f, j) => (
                <div key={j} style={{ marginBottom: 10 }}>
                  <div style={{ color: '#555', fontSize: 10, marginBottom: 3 }}>
                    {f === 'title' ? '제목 공식' : f === 'uploadTime' ? '최적 업로드' : f === 'tips' ? '핵심 팁' : f === 'caption' ? '캡션 전략' : f === 'commentKeyword' ? 'DM 키워드' : f}
                  </div>
                  {f === 'commentKeyword'
                    ? <div style={{ background: `rgba(236,72,153,0.15)`, borderRadius: 8, padding: '6px 10px', color: p.color, fontSize: 12, fontWeight: 700 }}>{p.data[f]}</div>
                    : <div style={{ color: '#ccc', fontSize: 12, lineHeight: 1.6 }}>{p.data[f]}</div>
                  }
                </div>
              ))}
              {p.data.stickers && (
                <div style={{ marginTop: 10 }}>
                  <div style={{ color: '#555', fontSize: 10, marginBottom: 4 }}>쇼핑 스티커</div>
                  {p.data.stickers.map((s, k) => <div key={k} style={{ color: '#a78bfa', fontSize: 12 }}>• {s}</div>)}
                </div>
              )}
              <div style={{ marginTop: 10 }}>
                <div style={{ color: '#555', fontSize: 10, marginBottom: 4 }}>해시태그</div>
                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                  {(p.data.hashtags || []).map((h, k) => <span key={k} style={{ background: `${p.color}18`, color: p.color, fontSize: 10, padding: '2px 7px', borderRadius: 12 }}>{h}</span>)}
                </div>
              </div>
            </div>
          ))}
          <div style={{ ...glass, padding: 20, width: '100%', border: '1px solid rgba(6,182,212,0.3)' }}>
            <div style={{ color: '#67e8f9', fontWeight: 700, fontSize: 13, marginBottom: 12 }}>🔄 크로스플랫폼 시너지</div>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
              {[
                { l: '재활용 전략', v: strategy.crossPlatform?.repurposeStrategy },
                { l: '스케줄',     v: strategy.crossPlatform?.timingSchedule },
              ].map((r, i) => (
                <div key={i} style={{ flex: 1, minWidth: 180 }}>
                  <div style={{ color: '#555', fontSize: 10, marginBottom: 4 }}>{r.l}</div>
                  <div style={{ color: '#ccc', fontSize: 12, lineHeight: 1.6 }}>{r.v}</div>
                </div>
              ))}
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: '#555', fontSize: 10, marginBottom: 4 }}>예상 ROI</div>
                <div style={{ color: '#10b981', fontSize: 22, fontWeight: 900 }}>{strategy.crossPlatform?.expectedROI}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
