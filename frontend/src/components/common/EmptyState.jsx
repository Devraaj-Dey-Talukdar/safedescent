export default function EmptyState({ icon = 'info', title, description, tone = 'neutral' }) {
  const iconBg = tone === 'safe' ? 'bg-safe text-on-safe' : 'bg-accent text-on-accent';

  return (
    <div className="bg-surface-secondary border border-outline-subtle rounded p-5 text-center flex flex-col items-center gap-2">
      <div className={`w-9 h-9 rounded ${iconBg} flex items-center justify-center shadow-btn-sm`}>
        <span className="material-symbols-outlined icon-filled" aria-hidden="true">
          {icon}
        </span>
      </div>
      <div className="font-title text-title-md text-on-surface">{title}</div>
      {description && (
        <p className="font-body text-body-sm text-on-surface-muted max-w-sm">{description}</p>
      )}
    </div>
  );
}
