import { useEffect, useState } from 'react';
import { formatClock } from '../../utils/formatters.js';

export default function Header({
  title,
  breadcrumb,
  backendConnected = false,
  dataMode = 'DEMO',
  isSidebarCollapsed = false,
  onToggleSidebar,
}) {
  const [clockText, setClockText] = useState(() => formatClock(new Date()));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setClockText(formatClock(new Date()));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <header className="bg-gradient-to-r from-brand-start via-accent to-brand-end px-4 xl:px-6 py-3 xl:py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-card z-10 min-w-0">
      <div className="flex items-center gap-3 min-w-0">
        {onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={isSidebarCollapsed ? 'Expand navigation sidebar' : 'Collapse navigation sidebar'}
            aria-expanded={!isSidebarCollapsed}
            title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="w-9 h-9 rounded bg-white/15 hover:bg-white/25 text-on-accent flex items-center justify-center transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-surface-card"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }} aria-hidden="true">
              menu
            </span>
          </button>
        )}

        <div className="min-w-0">
          <span className="font-label text-label-sm text-header-sub uppercase block leading-tight truncate">
            {breadcrumb}
          </span>
          <h1 className="font-headline text-headline-md text-on-accent leading-tight truncate">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2 xl:gap-3 min-w-0">
        {/* Backend Status Pill */}
        <div
          className="inline-flex items-center gap-1.5 xl:gap-2 px-2.5 xl:px-3 py-1.5 rounded-full bg-btn-slate-hover text-on-accent shadow-btn-sm"
          title={
            backendConnected
              ? 'Connected to FastAPI telemetry backend'
              : 'FastAPI backend integration is disconnected in UI-only demo mode'
          }
        >
          <span
            className={`material-symbols-outlined ${backendConnected ? 'text-safe' : 'text-warning'}`}
            style={{ fontSize: '16px' }}
            aria-hidden="true"
          >
            {backendConnected ? 'wifi' : 'wifi_off'}
          </span>
          <span className="font-label text-label-sm uppercase whitespace-nowrap">
            {backendConnected ? 'Backend Connected' : 'Backend Disconnected'}
          </span>
        </div>

        {/* Data Mode Badge */}
        <span
          role="status"
          className="inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full bg-safe text-on-safe font-label text-label-sm uppercase shadow-btn-sm whitespace-nowrap"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-surface-card" aria-hidden="true" />
          <span>{dataMode === 'LIVE' ? 'LIVE MODE' : 'DEMO MODE'}</span>
        </span>

        {/* Live Clock */}
        <div className="px-2.5 xl:px-3 py-1.5 rounded-full bg-surface-card text-on-surface flex items-center gap-1.5 xl:gap-2 shadow-btn-sm whitespace-nowrap">
          <span
            className="material-symbols-outlined text-accent"
            style={{ fontSize: '16px' }}
            aria-hidden="true"
          >
            schedule
          </span>
          <span className="font-mono text-mono-sm text-on-surface tabular-nums">{clockText}</span>
        </div>

        {/* Supervisor Profile */}
        <div className="flex items-center gap-2.5 pl-2.5 xl:pl-3 border-l border-header-divider">
          <div className="w-9 h-9 rounded-full bg-surface-card text-brand-start flex items-center justify-center shadow-btn-sm shrink-0">
            <span
              className="material-symbols-outlined icon-filled"
              style={{ fontSize: '20px' }}
              aria-hidden="true"
            >
              person
            </span>
          </div>
          <div className="hidden xl:block">
            <div className="font-label text-label-md text-on-accent leading-none whitespace-nowrap">
              Safety Supervisor
            </div>
            <div className="font-body text-body-sm text-header-sub mt-0.5 leading-none whitespace-nowrap">
              Command Desk 01
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
