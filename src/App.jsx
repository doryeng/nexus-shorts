import { useState } from 'react';
import { WorkflowProvider }  from './context/WorkflowContext';
import Dashboard         from './components/Dashboard';
import GlobalSourcing    from './components/GlobalSourcing';
import ItemAnalysis      from './components/ItemAnalysis';
import ScriptGenerator   from './components/ScriptGenerator';
import VoiceStudio       from './components/VoiceStudio';
import PlatformStrategy  from './components/PlatformStrategy';
import ShortsCreator     from './components/ShortsCreator';
import RevenueSimulator  from './components/RevenueSimulator';
import CompetitorMonitor from './components/CompetitorMonitor';

const TABS = [
  { id: 'dashboard',   label: '📊 대시보드',         icon: '📊' },
  { id: 'sourcing',    label: '🌏 글로벌 소싱',       icon: '🌏' },
  { id: 'analysis',    label: '🔍 아이템 분석',       icon: '🔍' },
  { id: 'script',      label: '📝 대본 생성',         icon: '📝' },
  { id: 'voice',       label: '🎙️ 음성 스튜디오',    icon: '🎙️' },
  { id: 'strategy',    label: '🚀 플랫폼 전략',       icon: '🚀' },
  { id: 'creator',     label: '🎬 쇼츠 제작실',       icon: '🎬' },
  { id: 'revenue',     label: '💰 수익 시뮬',         icon: '💰' },
  { id: 'competitor',  label: '👁️ 경쟁사 모니터',    icon: '👁️' },
];

/**
 * AppInner — WorkflowProvider 내부에서 activeTab 상태를 별도로 관리.
 * sendToNext(key, value, nextTab) 호출 시 탭 자동 전환을 위해
 * WorkflowContext의 onTabSwitch 콜백을 전달합니다.
 */
function AppInner() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard':  return <Dashboard />;
      case 'sourcing':   return <GlobalSourcing />;
      case 'analysis':   return <ItemAnalysis />;
      case 'script':     return <ScriptGenerator />;
      case 'voice':      return <VoiceStudio />;
      case 'strategy':   return <PlatformStrategy />;
      case 'creator':    return <ShortsCreator />;
      case 'revenue':    return <RevenueSimulator />;
      case 'competitor': return <CompetitorMonitor />;
      default:           return <Dashboard />;
    }
  };

  return (
    <WorkflowProvider onTabSwitch={setActiveTab}>
      <div style={{ minHeight: '100vh', background: '#0a0a0f', fontFamily: "'Noto Sans KR', -apple-system, sans-serif" }}>
        {/* 배경 그라디언트 효과 */}
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
          <div style={{ position: 'absolute', top: '-20%', left: '-10%', width: '60%', height: '60%', background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)' }} />
          <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '60%', height: '60%', background: 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)' }} />
        </div>

        {/* 헤더 */}
        <header style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(10,10,15,0.92)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.07)', padding: '0 20px' }}>
          <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>
            {/* 로고 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 900, color: '#fff', flexShrink: 0 }}>N</div>
              <div>
                <div style={{ color: '#fff', fontSize: 15, fontWeight: 800, letterSpacing: '-0.5px', lineHeight: 1.2 }}>NEXUS SHORTS PRO</div>
                <div style={{ color: '#7c3aed', fontSize: 9, fontWeight: 600, letterSpacing: 1 }}>v2.0 · 쇼츠 AI 자동화</div>
              </div>
            </div>

            {/* 데스크탑 탭 내비게이션 */}
            <nav style={{ display: 'flex', gap: 2, overflowX: 'auto', scrollbarWidth: 'none' }}>
              {TABS.map((t) => (
                <button key={t.id} id={`tab-${t.id}`}
                  onClick={() => setActiveTab(t.id)}
                  style={{
                    background: activeTab === t.id ? 'rgba(124,58,237,0.15)' : 'transparent',
                    border: 'none',
                    borderRadius: 8,
                    color: activeTab === t.id ? '#a78bfa' : '#555',
                    padding: '6px 10px',
                    fontSize: 11,
                    fontWeight: activeTab === t.id ? 700 : 400,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s',
                    fontFamily: 'inherit',
                  }}>
                  {t.label}
                </button>
              ))}
            </nav>

            {/* 상태 배지 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: 20, padding: '4px 10px' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', animation: 'pulse 2s infinite' }} />
                <span style={{ color: '#10b981', fontSize: 10, fontWeight: 600 }}>AI ACTIVE</span>
              </div>
            </div>
          </div>
        </header>

        {/* 메인 콘텐츠 */}
        <main style={{ position: 'relative', zIndex: 1, maxWidth: 1400, margin: '0 auto', padding: '24px 20px', minHeight: 'calc(100vh - 60px)' }}>
          {renderTab()}
        </main>

        {/* 모바일 하단 탭 바 */}
        <nav style={{ display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(10,10,15,0.95)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.07)', padding: '8px 4px', gap: 2 }}
          className="mobile-nav">
          {TABS.slice(0, 5).map((t) => (
            <button key={t.id}
              onClick={() => setActiveTab(t.id)}
              style={{ flex: 1, background: 'none', border: 'none', color: activeTab === t.id ? '#a78bfa' : '#444', cursor: 'pointer', padding: '6px 2px', fontSize: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              {t.icon}
              <span style={{ fontSize: 8 }}>{t.label.split(' ')[1]}</span>
            </button>
          ))}
        </nav>

        <style>{`
          @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
          @media (max-width:768px) {
            header nav { display: none !important; }
            .mobile-nav { display: flex !important; }
            main { padding-bottom: 70px !important; }
          }
          ::-webkit-scrollbar { width: 4px; height: 4px; }
          ::-webkit-scrollbar-track { background: transparent; }
          ::-webkit-scrollbar-thumb { background: rgba(124,58,237,0.4); border-radius: 2px; }
          input[type="range"] { -webkit-appearance: none; height: 4px; border-radius: 4px; background: rgba(255,255,255,0.1); }
          input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; border-radius: 50%; background: #7c3aed; cursor: pointer; }
        `}</style>
      </div>
    </WorkflowProvider>
  );
}

export default function App() {
  return <AppInner />;
}
