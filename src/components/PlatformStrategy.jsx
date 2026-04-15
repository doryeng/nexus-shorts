import { useState, useEffect } from 'react';
import { glass, btn, inp } from '../styles/globals';
import { Spinner } from './ui/Common';
import { useWorkflow } from '../context/WorkflowContext';
import WorkflowBanner from './WorkflowBanner';

export default function PlatformStrategy() {
  const { workflow, sendToNext } = useWorkflow();
  const [topic,    setTopic]    = useState('');
  const [loading,  setLoading]  = useState(false);
  const [strategy, setStrategy] = useState(null);

  // 음성 스튜디오 or 아이템 분석에서 전달된 데이터 자동 입력
  useEffect(() => {
    const src = workflow.analyzedItem?.productName
      || workflow.selectedChannel?.topProduct;
    if (src && !topic) setTopic(src);
  }, [workflow.analyzedItem, workflow.selectedChannel]);

  const generate = async () => {
    if (!topic.trim()) return;
    setLoading(true); setStrategy(null);
    await new Promise((r) => setTimeout(r, 1700));

    // 음성 분석 결과 반영
    const dur             = workflow.voiceResult?.estimatedDur || '60초';
    const hookScore       = workflow.voiceResult?.hookStrength || 80;
    const viralScore      = workflow.analyzedItem?.viralPotential || 75;
    const channelPlatform = workflow.selectedChannel?.platform || 'YouTube';

    setStrategy({
      topic,
      contentType: '상품 리뷰 + 튜토리얼',
      channels: [
        { name: channelPlatform, priority: '최우선', frequency: '주 5회', bestTime: '저녁 7~10시', cpm: hookScore * 800, conversion: '4.2%' },
        { name: channelPlatform === 'YouTube' ? 'Instagram' : 'YouTube', priority: '보조',  frequency: '주 3회', bestTime: '낮 12~2시', cpm: viralScore * 500, conversion: '2.8%' },
        { name: 'TikTok', priority: '테스트', frequency: '주 2회', bestTime: '오후 6~8시', cpm: 30000,  conversion: '6.1%' },
      ],
      seoKeywords: [`${topic} 추천`, `${topic} 후기`, `${topic} 사용법`, `${topic} 가격 비교`, '쇼핑 리뷰'],
      schedule: [
        { day: '월', content: `[훅형] ${topic} — 아무도 말 안 해준 진실` },
        { day: '수', content: `[리뷰형] ${topic} 실제 사용 30일 후기` },
        { day: '금', content: `[비교형] ${topic} vs 경쟁 제품 완전 분석` },
        { day: '일', content: `[팁형] ${topic} 200% 활용하는 꿀팁 모음` },
      ],
      affiliate: {
        primary: '알리익스프레스 파트너스 (13~15%)',
        secondary: '쿠팡 파트너스 (6.7%)',
        estimated: `₩${(viralScore * hookScore * 120).toLocaleString()} / 월`,
      },
      actionSteps: [
        `${dur} 분량의 쇼츠 완성 → 오늘 바로 업로드`,
        '영상 설명란에 어필리에이트 링크 3개 배치',
        `인스타그램 릴스 동시 업로드 (${dur} 편집본)`,
        '유튜브 커뮤니티 탭에 썸네일 미리 공개',
        '1주일 후 조회수 데이터 기반 추가 전략 수립',
      ],
    });
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <WorkflowBanner currentTab="strategy" />

      {/* 연결 알림 */}
      {(workflow.voiceResult || workflow.analyzedItem) && (
        <div style={{ ...glass, padding: '12px 18px', border: '1px solid rgba(245,158,11,0.3)', display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(245,158,11,0.05)' }}>
          <span style={{ fontSize: 18 }}>🔗</span>
          <div>
            <div style={{ color: '#fbbf24', fontSize: 12, fontWeight: 700 }}>이전 단계 데이터 연결됨</div>
            <div style={{ color: '#555', fontSize: 11 }}>
              {workflow.voiceResult && <>음성 분석 결과 (예상 {workflow.voiceResult.estimatedDur}) · </>}
              {workflow.analyzedItem && <>바이럴 점수 {workflow.analyzedItem.viralPotential}점</>} 기반으로 전략이 최적화됩니다
            </div>
          </div>
        </div>
      )}

      <div style={{ ...glass, padding: 22 }}>
        <div style={{ color: '#ccc', fontSize: 13, fontWeight: 600, marginBottom: 14 }}>🎯 AI 플랫폼 전략 수립</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <input id="input-topic" value={topic} onChange={(e) => setTopic(e.target.value)}
            placeholder="주제 / 제품명 입력" onKeyDown={(e) => e.key === 'Enter' && generate()}
            style={{ ...inp, flex: 1 }} />
          <button id="btn-strategy" onClick={generate} style={btn()}>
            {loading ? '생성 중...' : '⚡ 전략 수립'}
          </button>
        </div>
      </div>

      {loading && <div style={{ ...glass, padding: 24, display: 'flex', alignItems: 'center', gap: 12 }}><Spinner /><span style={{ color: '#aaa', fontSize: 13 }}>최적 플랫폼 전략 수립 중...</span></div>}

      {strategy && !loading && (
        <>
          {/* 채널별 전략 */}
          <div style={{ ...glass, padding: 22 }}>
            <div style={{ color: '#aaa', fontSize: 10, marginBottom: 14 }}>📺 채널별 전략</div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {strategy.channels.map((ch, i) => (
                <div key={i} style={{ flex: 1, minWidth: 160, background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: 14, border: `1px solid ${i === 0 ? 'rgba(124,58,237,0.3)' : 'rgba(255,255,255,0.06)'}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ color: '#fff', fontSize: 13, fontWeight: 700 }}>{ch.name}</span>
                    <span style={{ fontSize: 9, background: i === 0 ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.06)', color: i === 0 ? '#a78bfa' : '#555', borderRadius: 20, padding: '2px 7px' }}>{ch.priority}</span>
                  </div>
                  {[['게시 빈도', ch.frequency], ['최적 시간대', ch.bestTime], ['예상 CPM', `₩${ch.cpm.toLocaleString()}`], ['전환율', ch.conversion]].map(([k, v], j) => (
                    <div key={j} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 11 }}>
                      <span style={{ color: '#555' }}>{k}</span>
                      <span style={{ color: '#ccc' }}>{v}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* 콘텐츠 캘린더 + SEO + 수익 */}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <div style={{ ...glass, padding: 18, flex: 1, minWidth: 200 }}>
              <div style={{ color: '#aaa', fontSize: 10, marginBottom: 10 }}>📅 주간 콘텐츠 캘린더</div>
              {strategy.schedule.map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 8, alignItems: 'flex-start' }}>
                  <span style={{ background: 'rgba(124,58,237,0.15)', color: '#a78bfa', fontSize: 10, fontWeight: 700, borderRadius: 6, padding: '3px 8px', minWidth: 24, textAlign: 'center' }}>{s.day}</span>
                  <span style={{ color: '#ccc', fontSize: 11, lineHeight: 1.4 }}>{s.content}</span>
                </div>
              ))}
            </div>
            <div style={{ ...glass, padding: 18, flex: 1, minWidth: 180 }}>
              <div style={{ color: '#aaa', fontSize: 10, marginBottom: 10 }}>🔑 SEO 키워드</div>
              {strategy.seoKeywords.map((kw, i) => (
                <span key={i} style={{ display: 'inline-block', margin: '3px 3px', background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)', borderRadius: 20, padding: '3px 10px', fontSize: 11, color: '#67e8f9' }}>#{kw}</span>
              ))}
              <div style={{ marginTop: 14 }}>
                <div style={{ color: '#aaa', fontSize: 10, marginBottom: 8 }}>💰 제휴 수익 예측</div>
                {[['주력 제휴', strategy.affiliate.primary], ['보조 제휴', strategy.affiliate.secondary], ['월 예상 수익', strategy.affiliate.estimated]].map(([k, v], i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', fontSize: 11, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <span style={{ color: '#555' }}>{k}</span>
                    <span style={{ color: i === 2 ? '#f59e0b' : '#ccc', fontWeight: i === 2 ? 700 : 400 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 실행 액션 플랜 */}
          <div style={{ ...glass, padding: 18 }}>
            <div style={{ color: '#aaa', fontSize: 10, marginBottom: 10 }}>⚡ 즉시 실행 플랜</div>
            {strategy.actionSteps.map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 8 }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#34d399', fontSize: 10, fontWeight: 700 }}>{i + 1}</div>
                <span style={{ color: '#ccc', fontSize: 12, lineHeight: 1.5, paddingTop: 2 }}>{step}</span>
              </div>
            ))}
          </div>

          {/* 쇼츠 제작실로 전달 버튼 */}
          <div style={{ ...glass, padding: 18, border: '1px solid rgba(124,58,237,0.3)', background: 'rgba(124,58,237,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ color: '#a78bfa', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>🎬 쇼츠 제작실로 이동</div>
                <div style={{ color: '#555', fontSize: 11 }}>전략이 수립되었습니다. 지금 영상을 제작해보세요!</div>
              </div>
              <button
                id="btn-to-creator"
                onClick={() => sendToNext('platformStrategy', strategy, 'creator')}
                style={{ ...btn(), background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', padding: '10px 22px', fontSize: 13, fontWeight: 700 }}
              >
                🎬 보내기 →
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
