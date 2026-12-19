import IncidentHistory from '../components/incidents/IncidentHistory.jsx';

export default function IncidentHistoryPage({
  incidents = [],
  onSelectWorker,
  onAcknowledgeIncident,
  isLiveConnection = false,
}) {
  return (
    <div className="flex flex-col gap-5">
      <IncidentHistory
        incidents={incidents}
        onSelectWorker={onSelectWorker}
        onAcknowledge={onAcknowledgeIncident}
        isLiveConnection={isLiveConnection}
      />
    </div>
  );
}
