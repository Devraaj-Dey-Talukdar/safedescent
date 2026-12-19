import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  API_CONFIG,
  acknowledgeIncident,
  getDashboardSnapshot,
  setDemoScenario,
} from '../services/telemetryService.js';

export const VIEW_META = {
  overview: { title: 'Overview', breadcrumb: 'SafeDescent / Dashboard' },
  workers: { title: 'Workers', breadcrumb: 'SafeDescent / Workers' },
  sensors: { title: 'Sensor Monitoring', breadcrumb: 'SafeDescent / Sensors' },
  exposure: { title: 'Exposure Management', breadcrumb: 'SafeDescent / Exposure' },
  incidents: { title: 'Incident History', breadcrumb: 'SafeDescent / Incidents' },
  settings: { title: 'Settings', breadcrumb: 'SafeDescent / Settings' },
};

/**
 * Single centralized state hook powering all SafeDescent pages, drawers,
 * scenario switching, filtering, and local incident acknowledgement.
 */
export function useDashboardData() {
  const [activeView, setActiveView] = useState('overview');
  const [snapshot, setSnapshot] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedWorkerId, setSelectedWorkerId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const loadingTimerRef = useRef(null);

  // Load once in DEMO mode; poll FastAPI every two seconds in LIVE mode.
  useEffect(() => {
    let mounted = true;
    let requestInFlight = false;

    const refreshSnapshot = async () => {
      if (requestInFlight) return;
      requestInFlight = true;
      try {
        const data = await getDashboardSnapshot('CRITICAL');
        if (mounted) {
          setSnapshot(data);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setSnapshot((current) => current ? { ...current, backendConnected: false } : current);
          setError(err?.message || 'Unable to load SafeDescent telemetry.');
        }
      } finally {
        requestInFlight = false;
      }
    };

    refreshSnapshot();
    const pollId = API_CONFIG.dataMode === 'LIVE'
      ? window.setInterval(refreshSnapshot, API_CONFIG.pollIntervalMs)
      : null;

    return () => {
      mounted = false;
      if (pollId) window.clearInterval(pollId);
      if (loadingTimerRef.current) window.clearTimeout(loadingTimerRef.current);
    };
  }, []);

  const changeScenario = useCallback(async (scenarioKey) => {
    try {
      setError(null);
      const next = await setDemoScenario(scenarioKey);
      setSnapshot(next);
    } catch (err) {
      setError(err?.message || 'Failed to switch scenario.');
    }
  }, []);

  const handleAcknowledgeIncident = useCallback(
    async (incidentId) => {
      try {
        setError(null);
        const currentScenario = snapshot?.scenario || 'CRITICAL';
        const next = await acknowledgeIncident(incidentId, currentScenario);
        setSnapshot(next);
      } catch (err) {
        setError(err?.message || 'Failed to acknowledge incident locally.');
      }
    },
    [snapshot?.scenario],
  );

  const toggleTestLoading = useCallback(() => {
    if (loadingTimerRef.current) {
      window.clearTimeout(loadingTimerRef.current);
      loadingTimerRef.current = null;
    }

    setIsLoading((prev) => {
      const next = !prev;
      if (next) {
        loadingTimerRef.current = window.setTimeout(() => {
          setIsLoading(false);
          loadingTimerRef.current = null;
        }, 1800);
      }
      return next;
    });
  }, []);

  const openWorkerDrawer = useCallback((workerId) => {
    setSelectedWorkerId(workerId);
  }, []);

  const closeWorkerDrawer = useCallback(() => {
    setSelectedWorkerId(null);
  }, []);

  const toggleSidebar = useCallback(() => {
    setIsSidebarCollapsed((prev) => !prev);
  }, []);

  const workers = snapshot?.workers ?? [];

  const filteredWorkers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return workers.filter((worker) => {
      const matchesQuery =
        !query ||
        worker.id.toLowerCase().includes(query) ||
        worker.zone.toLowerCase().includes(query) ||
        worker.deviceId.toLowerCase().includes(query);
      const matchesStatus = statusFilter === 'ALL' || worker.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [workers, searchQuery, statusFilter]);

  const selectedWorker = useMemo(() => {
    if (!selectedWorkerId) return null;
    return workers.find((w) => w.id === selectedWorkerId) || null;
  }, [workers, selectedWorkerId]);

  const selectedWorkerIncidents = useMemo(() => {
    if (!selectedWorkerId) return [];
    const history = snapshot?.incidentHistory ?? [];
    return history.filter((item) => item.workerId === selectedWorkerId);
  }, [snapshot?.incidentHistory, selectedWorkerId]);

  const currentViewMeta = VIEW_META[activeView] || VIEW_META.overview;

  return {
    // Navigation
    activeView,
    setActiveView,
    currentViewMeta,

    // Snapshot & config
    snapshot,
    apiConfig: { ...API_CONFIG, backendConnected: snapshot?.backendConnected ?? false },
    scenario: snapshot?.scenario ?? 'CRITICAL',
    workers,
    filteredWorkers,
    stats: snapshot?.stats ?? { total: 0, safe: 0, warning: 0, critical: 0 },
    featuredWorker: snapshot?.featuredWorker ?? null,
    highestExposureWorker: snapshot?.highestExposureWorker ?? null,
    sensorSummary: snapshot?.sensorSummary ?? null,
    activeIncident: snapshot?.activeIncident ?? null,
    incidentHistory: snapshot?.incidentHistory ?? [],
    exposureLimitMinutes: snapshot?.exposureLimitMinutes ?? API_CONFIG.exposureLimitMinutes,

    // Filters
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,

    // Drawer
    selectedWorker,
    selectedWorkerIncidents,
    openWorkerDrawer,
    closeWorkerDrawer,

    // Actions & state
    changeScenario,
    acknowledgeIncident: handleAcknowledgeIncident,
    isLoading,
    toggleTestLoading,
    error,
    isSidebarCollapsed,
    toggleSidebar,
  };
}
