const PRIMARY_NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: 'home' },
  { id: 'workers', label: 'Workers', icon: 'group' },
  { id: 'sensors', label: 'Sensor Monitoring', icon: 'monitoring' },
  { id: 'exposure', label: 'Exposure Management', icon: 'timer' },
  { id: 'incidents', label: 'Incident History', icon: 'error' },
];

export default function Sidebar({ activeView, onNavigate, isCollapsed = false }) {
  return (
    <aside
      aria-label="Sidebar Navigation"
      className={`shrink-0 bg-sidebar text-on-accent flex flex-col justify-between sticky top-0 h-screen overflow-y-auto overflow-x-hidden shadow-card z-20 transition-[width] duration-200 ease-out ${
        isCollapsed ? 'w-[68px]' : 'w-[220px]'
      }`}
    >
      <div>
        {/* Top Brand Block */}
        <div
          className={`bg-gradient-to-br from-brand-start to-brand-end flex flex-col items-center text-center transition-all duration-200 ${
            isCollapsed ? 'px-2 py-4 gap-0' : 'px-5 pt-6 pb-5 gap-2.5'
          }`}
        >
          <div
            className={`rounded-full bg-surface-card flex items-center justify-center shadow-btn shrink-0 transition-all duration-200 ${
              isCollapsed ? 'w-10 h-10' : 'w-14 h-14'
            }`}
            title={isCollapsed ? 'SafeDescent Worker Safety' : undefined}
          >
            <span
              className="material-symbols-outlined text-accent icon-filled"
              style={{ fontSize: isCollapsed ? '22px' : '30px' }}
              aria-hidden="true"
            >
              shield
            </span>
          </div>
          {!isCollapsed && (
            <div className="min-w-0">
              <div className="font-headline text-headline-sm text-on-accent tracking-wide leading-tight whitespace-nowrap">
                SAFEDESCENT
              </div>
              <div className="font-label text-label-sm text-header-sub uppercase tracking-wider mt-0.5 whitespace-nowrap">
                WORKER SAFETY
              </div>
            </div>
          )}
        </div>

        {/* Navigation: Full-Width Bars */}
        <nav className="py-3 flex flex-col" aria-label="Primary Navigation">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                aria-label={isCollapsed ? item.label : undefined}
                title={isCollapsed ? item.label : undefined}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center rounded-none font-label text-label-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
                  isCollapsed ? 'justify-center px-0 py-3.5' : 'gap-3 px-5 py-3.5 text-left'
                } ${
                  isActive
                    ? 'bg-sidebar-active text-on-accent border-l-2 border-accent'
                    : 'bg-sidebar text-nav-text hover:bg-sidebar-hover hover:text-on-accent border-l-2 border-transparent'
                }`}
              >
                <span
                  className={`material-symbols-outlined shrink-0 ${isActive ? 'icon-filled' : ''}`}
                  style={{ fontSize: isCollapsed ? '20px' : '18px' }}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Sidebar Footer */}
      <div className="flex flex-col border-t border-sidebar-border">
        <button
          type="button"
          aria-current={activeView === 'settings' ? 'page' : undefined}
          aria-label={isCollapsed ? 'Settings' : undefined}
          title={isCollapsed ? 'Settings' : undefined}
          onClick={() => onNavigate('settings')}
          className={`w-full flex items-center rounded-none font-label text-label-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
            isCollapsed ? 'justify-center px-0 py-3.5' : 'gap-3 px-5 py-3.5 text-left'
          } ${
            activeView === 'settings'
              ? 'bg-sidebar-active text-on-accent border-l-2 border-accent'
              : 'bg-sidebar text-nav-text hover:bg-sidebar-hover hover:text-on-accent border-l-2 border-transparent'
          }`}
        >
          <span
            className={`material-symbols-outlined shrink-0 ${
              activeView === 'settings' ? 'icon-filled' : ''
            }`}
            style={{ fontSize: isCollapsed ? '20px' : '18px' }}
            aria-hidden="true"
          >
            settings
          </span>
          {!isCollapsed && <span className="truncate">Settings</span>}
        </button>

        {isCollapsed ? (
          <div
            className="mx-auto my-3 w-9 h-9 rounded bg-sidebar-hover flex items-center justify-center"
            title="System v0.4.2-demo · Local Demo State"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-warning shrink-0" aria-hidden="true" />
          </div>
        ) : (
          <div className="m-3 p-3 rounded bg-sidebar-hover flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-nav-muted uppercase">System</span>
              <span className="font-mono text-mono-sm text-nav-text tabular-nums">v0.4.2-demo</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-warning shrink-0" aria-hidden="true" />
              <span className="font-body text-body-sm text-surface truncate">Local Demo State</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
