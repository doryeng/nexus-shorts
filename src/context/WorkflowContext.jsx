import { createContext, useContext, useState, useCallback } from 'react';

/**
 * WorkflowContext
 * 각 탭간 데이터를 공유하는 전역 상태.
 * 워크플로우: 소싱 → 아이템분석 → 대본생성 → 음성스튜디오 → 플랫폼전략 → 쇼츠제작실
 */

const WorkflowContext = createContext(null);

export function WorkflowProvider({ children, onTabSwitch }) {
  const [workflow, setWorkflow] = useState({
    // ① 소싱에서 선택한 채널/카테고리
    selectedChannel: null,      // { name, category, platform, roi }
    // ② 아이템 분석 결과
    analyzedItem: null,         // { productName, viralPotential, estimatedRevenue, hookIdeas }
    // ③ 생성된 대본
    generatedScript: null,      // string
    // ④ 음성 최적화된 최종 대본
    optimizedScript: null,      // string
    // ⑤ 플랫폼 전략 결과
    platformStrategy: null,     // { youtube, instagram, crossPlatform }
    // ⑥ 쇼츠 제작 데이터
    shortsCreated: null,        // { scenes, thumbnail, bgm, checklist }
    // 워크플로우 히스토리 (어떤 단계까지 완료했는지)
    completedSteps: [],
  });

  const updateWorkflow = useCallback((key, value) => {
    setWorkflow((prev) => ({
      ...prev,
      [key]: value,
      completedSteps: prev.completedSteps.includes(key)
        ? prev.completedSteps
        : [...prev.completedSteps, key],
    }));
  }, []);

  const resetWorkflow = useCallback(() => {
    setWorkflow({
      selectedChannel: null,
      analyzedItem: null,
      generatedScript: null,
      optimizedScript: null,
      platformStrategy: null,
      shortsCreated: null,
      completedSteps: [],
    });
  }, []);

  /** 다음 탭으로 이동 + 데이터 저장을 원자적으로 처리 */
  const sendToNext = useCallback((key, value, nextTab) => {
    updateWorkflow(key, value);
    if (onTabSwitch) {
      // 살짝 지연해서 상태 업데이트가 완료된 후 탭 전환
      setTimeout(() => onTabSwitch(nextTab), 50);
      // 스크롤 맨 위로
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [updateWorkflow, onTabSwitch]);

  return (
    <WorkflowContext.Provider value={{ workflow, updateWorkflow, sendToNext, resetWorkflow }}>
      {children}
    </WorkflowContext.Provider>
  );
}

export function useWorkflow() {
  const ctx = useContext(WorkflowContext);
  if (!ctx) throw new Error('useWorkflow must be used inside WorkflowProvider');
  return ctx;
}

/** 워크플로우 단계 정의 */
export const WORKFLOW_STEPS = [
  { key: 'selectedChannel', tab: 'sourcing',    label: '소싱 채널 선택',   icon: '🌏' },
  { key: 'analyzedItem',    tab: 'analysis',    label: '아이템 분석',       icon: '🔍' },
  { key: 'generatedScript', tab: 'script',      label: '대본 생성',         icon: '📝' },
  { key: 'optimizedScript', tab: 'voice',       label: '음성 최적화',       icon: '🎙️' },
  { key: 'platformStrategy',tab: 'strategy',    label: '플랫폼 전략',       icon: '🚀' },
  { key: 'shortsCreated',   tab: 'creator',     label: '쇼츠 제작실',       icon: '🎬' },
];
