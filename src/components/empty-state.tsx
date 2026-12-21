export function EmptyState({
  icon = "\u{2728}",
  title,
  description,
  href,
  actionLabel,
}: {
  icon?: string;
  title: string;
  description: string;
  href?: string;
  actionLabel?: string;
}) {
  return (
    <div className="lotus-empty">
      <span className="text-4xl" aria-hidden="true">
        {icon}
      </span>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="max-w-sm text-sm text-muted">{description}</p>
      {href && actionLabel && (
        <a
          href={href}
          className="lotus-button"
        >
          {actionLabel}
        </a>
      )}
    </div>
  );
}