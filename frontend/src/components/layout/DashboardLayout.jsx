import LoadingBanner from '../common/LoadingBanner.jsx';
import Header from './Header.jsx';
import Sidebar from './Sidebar.jsx';

export default function DashboardLayout({
  activeView,
  onNavigate,
  isSidebarCollapsed = false,
  onToggleSidebar,
  title,
  breadcrumb,
  backendConnected,
  dataMode,
  isLoading,
  error,
  children,
}) {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex bg-surface text-on-surface">
      <Sidebar
        activeView={activeView}
        onNavigate={onNavigate}
        isCollapsed={isSidebarCollapsed}
      />

      <div className="flex-1 flex flex-col min-w-0 max-w-full">
        <Header
          title={title}
          breadcrumb={breadcrumb}
          backendConnected={backendConnected}
          dataMode={dataMode}
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleSidebar={onToggleSidebar}
        />

        <main className="flex-1 p-4 xl:p-6 flex flex-col gap-4 xl:gap-5 min-w-0">
          <LoadingBanner visible={isLoading} />

          {error && (
            <div
              role="alert"
              className="bg-critical-container border border-critical rounded p-4 text-on-critical-container flex items-center gap-3"
            >
              <span className="material-symbols-outlined text-critical" aria-hidden="true">
                error
              </span>
              <span className="font-body text-body-sm">{error}</span>
            </div>
          )}

          {children}
        </main>
      </div>
    </div>
  );
}
