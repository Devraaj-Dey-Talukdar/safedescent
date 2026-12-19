import { SCENARIO_ORDER } from '../../data/mockScenarios.js';

export default function DemoScenarioController({
  currentScenario,
  onSelectScenario,
  isLoading,
  onTestLoading,
}) {
  function getButtonClasses(scenarioKey) {
    const isActive = currentScenario === scenarioKey;
    if (!isActive) {
      return 'bg-btn-slate text-on-accent hover:bg-btn-slate-hover';
    }
    if (scenarioKey === 'CRITICAL') {
      return 'bg-critical text-on-critical';
    }
    if (scenarioKey === 'WARNING') {
      return 'bg-warning text-on-warning';
    }
    return 'bg-safe text-on-safe';
  }

  return (
    <section className="bg-surface-card border-2 border-dashed border-outline rounded p-4 xl:p-5 shadow-card flex flex-col gap-4 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="material-symbols-outlined text-accent shrink-0" aria-hidden="true">
            tune
          </span>
          <h2 className="font-headline text-headline-sm text-on-surface uppercase tracking-wide">
            DEMO SCENARIO CONTROLLER
          </h2>
        </div>
        <span className="px-2.5 py-0.5 rounded-sm bg-warning text-on-warning font-label text-label-sm uppercase whitespace-nowrap shrink-0">
          SIMULATION ONLY
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 xl:gap-3 min-w-0" role="group" aria-label="Demo scenario controls">
        {SCENARIO_ORDER.map((scenarioKey) => (
          <button
            key={scenarioKey}
            type="button"
            aria-pressed={currentScenario === scenarioKey}
            onClick={() => onSelectScenario(scenarioKey)}
            className={`px-2 xl:px-3 py-2 xl:py-2.5 rounded font-label text-label-md xl:text-label-lg shadow-btn transition-colors whitespace-nowrap truncate focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent ${getButtonClasses(
              scenarioKey,
            )}`}
          >
            {scenarioKey}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-outline-subtle">
        <span className="font-body text-body-sm text-on-surface-muted">
          Local UI state only — no backend calls
        </span>
        <button
          type="button"
          onClick={onTestLoading}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-btn-slate text-on-accent font-label text-label-sm shadow-btn-sm hover:bg-btn-slate-hover transition-colors"
        >
          <span
            className={`material-symbols-outlined ${isLoading ? 'animate-spin' : ''}`}
            style={{ fontSize: '14px' }}
            aria-hidden="true"
          >
            refresh
          </span>
          <span>{isLoading ? 'Stop Loading' : 'Test Loading'}</span>
        </button>
      </div>
    </section>
  );
}
