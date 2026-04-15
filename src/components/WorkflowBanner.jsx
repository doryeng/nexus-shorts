import { useWorkflow, WORKFLOW_STEPS } from '../context/WorkflowContext';

/**
 * WorkflowBanner
 * 각 탭 상단에 표시되는 워크플로우 진행 상태 바.
 * 완료된 단계는 밝게, 현재 단계는 강조, 미완료는 어둡게 표시.
 */
export default function WorkflowBanner({ currentTab }) {
  const { workflow } = useWorkflow();
  const completedKeys = workflow.completedSteps;

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 0,
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 14, padding: '10px 16px',
      marginBottom: 18, overflowX: 'auto',
    }}>
      <span style={{ color: '#555', fontSize: 10, fontWeight: 600, marginRight: 12, flexShrink: 0 }}>워크플로우</span>
      {WORKFLOW_STEPS.map((step, i) => {
        const isDone    = completedKeys.includes(step.key);
        const isCurrent = step.tab === currentTab;
        return (
          <div key={step.key} style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '4px 10px', borderRadius: 20,
              background: isCurrent ? 'rgba(124,58,237,0.2)' : isDone ? 'rgba(16,185,129,0.1)' : 'transparent',
              border: `1px solid ${isCurrent ? '#7c3aed' : isDone ? '#10b981' : 'transparent'}`,
              flexShrink: 0,
            }}>
              <span style={{ fontSize: 12 }}>{step.icon}</span>
              <span style={{
                fontSize: 10, fontWeight: isCurrent ? 700 : 400,
                color: isCurrent ? '#a78bfa' : isDone ? '#10b981' : '#444',
              }}>
                {step.label}
              </span>
              {isDone && !isCurrent && <span style={{ fontSize: 9, color: '#10b981' }}>✓</span>}
            </div>
            {i < WORKFLOW_STEPS.length - 1 && (
              <div style={{ width: 20, height: 1, background: isDone ? 'rgba(16,185,129,0.4)' : 'rgba(255,255,255,0.07)', flexShrink: 0 }} />
            )}
          </div>
        );
      })}
    </div>
  );
}
