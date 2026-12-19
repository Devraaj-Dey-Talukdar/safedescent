import { formatPointsAttribute } from '../../utils/formatters.js';

export default function Sparkline({ points = [], stroke = '#2563EB', className = 'w-20 h-7' }) {
  if (!points.length) return null;

  return (
    <svg className={className} viewBox="0 0 80 28" fill="none" aria-hidden="true">
      <polyline
        points={formatPointsAttribute(points)}
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
