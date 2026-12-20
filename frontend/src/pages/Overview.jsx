import DemoScenarioController from '../components/dashboard/DemoScenarioController.jsx';
import ExposureManagement from '../components/dashboard/ExposureManagement.jsx';
import IncidentPanel from '../components/dashboard/IncidentPanel.jsx';
import OverviewStats from '../components/dashboard/OverviewStats.jsx';
import SensorMonitoring from '../components/dashboard/SensorMonitoring.jsx';
import WorkerMonitoring from '../components/dashboard/WorkerMonitoring.jsx';

export default function OverviewPage({
  stats,
  filteredWorkers,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  featuredWorker,
  highestExposureWorker,
  exposureLimitMinutes,
  sensorSummary,
  activeIncident,
  incidentHistory,
  scenario,
  isLoading,
  onSelectScenario,
  onTestLoading,
  onAcknowledgeIncident,
  onSelectWorker,
  onNavigate,
  isLiveConnection = false,
}) {
  return (
    <div className="flex flex-col gap-4 xl:gap-5 min-w-0">
      <OverviewStats stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 xl:gap-5 items-start min-w-0">
        {/* LEFT 7 COLUMNS: WORKER MONITORING + 2x2 SENSOR GRID */}
        <div className="lg:col-span-7 flex flex-col gap-4 xl:gap-5 min-w-0">
          <WorkerMonitoring
            workers={filteredWorkers}
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            statusFilter={statusFilter}
            onStatusFilterChange={onStatusFilterChange}
            onSelectWorker={onSelectWorker}
          />
          <SensorMonitoring featuredWorker={featuredWorker} sensorSummary={sensorSummary} />
        </div>

        {/* RIGHT 5 COLUMNS: INCIDENT ALERT PANEL + EXPOSURE MANAGEMENT + DEMO CONTROLLER */}
        <div className="lg:col-span-5 flex flex-col gap-4 xl:gap-5 min-w-0">
          <IncidentPanel
            activeIncident={activeIncident}
            recentHistory={incidentHistory}
            onAcknowledge={onAcknowledgeIncident}
            onViewWorker={onSelectWorker}
            onViewAllIncidents={() => onNavigate('incidents')}
            isLiveConnection={isLiveConnection}
          />
          <ExposureManagement
            worker={highestExposureWorker}
            limitMinutes={exposureLimitMinutes}
          />
          {!isLiveConnection && (
            <DemoScenarioController
              currentScenario={scenario}
              onSelectScenario={onSelectScenario}
              isLoading={isLoading}
              onTestLoading={onTestLoading}
            />
          )}
        </div>
      </div>
    </div>
  );
}
