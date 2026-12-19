/**
 * Pure formatting helpers for SafeDescent dashboard UI.
 */

export function pad2(value) {
  return String(value ?? 0).padStart(2, '0');
}

export function formatClock(date = new Date()) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(
    date.getHours(),
  )}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
}

export function formatTimeFromIso(isoString) {
  if (!isoString) return '—';
  // Extract HH:MM:SS cleanly from ISO UTC timestamp to stay deterministic with mock timestamps
  const match = String(isoString).match(/T(\d{2}:\d{2}:\d{2})/);
  if (match) return match[1];
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return String(isoString);
  return `${pad2(parsed.getHours())}:${pad2(parsed.getMinutes())}:${pad2(parsed.getSeconds())}`;
}

export function formatValue(value, suffix = '', fallback = '—') {
  if (value === null || value === undefined || Number.isNaN(value)) return fallback;
  return `${value}${suffix}`;
}

export function formatZone(zone) {
  if (!zone) return 'Unknown';
  const normalized = String(zone).replace(/_/g, ' ');
  return normalized.replace(/\b([A-Z])([A-Z]*)\b/g, (_, first, rest) => `${first}${rest.toLowerCase()}`);
}

export function formatPointsAttribute(flatCoords = []) {
  const pairs = [];
  for (let i = 0; i < flatCoords.length; i += 2) {
    if (flatCoords[i + 1] !== undefined) {
      pairs.push(`${flatCoords[i]},${flatCoords[i + 1]}`);
    }
  }
  return pairs.join(' ');
}

export function getExposureStats(elapsedMinutes, limitMinutes) {
  const limit = Number.isFinite(limitMinutes) && limitMinutes > 0 ? limitMinutes : 30;
  const available = Number.isFinite(elapsedMinutes) && elapsedMinutes >= 0;
  if (!available) return { elapsed: null, remaining: null, limit, percent: null, available: false };
  const elapsed = elapsedMinutes;
  const remaining = Math.max(0, limit - elapsed);
  const percent = Math.min(100, Math.round((elapsed / limit) * 100));
  return { elapsed, remaining, limit, percent, available: true };
}

export function getProvenanceLabel(source, mode = 'DEMO') {
  const normalizedSource = source ? String(source).toUpperCase() : null;
  const normalizedMode = mode ? String(mode).toUpperCase() : 'DEMO';

  if (normalizedSource === 'LIVE') return 'LIVE';
  if (normalizedSource === 'SIMULATED') return 'SIMULATED';
  if (normalizedSource === 'BLE') return 'BLE';
  if (normalizedSource === 'DEMO') return 'DEMO';
  if (normalizedSource === 'UNKNOWN') return 'UNKNOWN';
  if (normalizedMode === 'LIVE') return 'LIVE';
  if (normalizedMode === 'DEMO') return 'DEMO';
  return 'UNKNOWN';
}

export function getRelativeTimeLabel(timestamp, fallbackLabel) {
  if (fallbackLabel) return fallbackLabel;
  if (!timestamp) return 'Unknown';
  const ms = Date.now() - new Date(timestamp).getTime();
  if (Number.isNaN(ms) || ms < 0) return 'Just now';
  const seconds = Math.floor(ms / 1000);
  if (seconds <= 1) return 'Just now';
  if (seconds < 60) return `${seconds} sec ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  return formatTimeFromIso(timestamp);
}
