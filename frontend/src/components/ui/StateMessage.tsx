interface StateMessageProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  variant?: 'empty' | 'error';
}

export function LoadingSpinner({ label = 'Loading...' }: { label?: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 text-muted"
      role="status"
      aria-live="polite"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-secondary" />
      <p className="mt-3 text-sm font-medium">{label}</p>
    </div>
  );
}

export function StateMessage({
  title,
  description,
  action,
  variant = 'empty',
}: StateMessageProps) {
  const isError = variant === 'error';
  return (
    <div
      className={`rounded-xl border p-8 text-center ${
        isError
          ? 'border-danger/30 bg-danger/5 text-danger'
          : 'border-border bg-surface text-ink'
      }`}
      role={isError ? 'alert' : undefined}
    >
      <h2 className="text-lg font-semibold">{title}</h2>
      {description && (
        <p className={`mt-1.5 text-sm ${isError ? 'text-danger/90' : 'text-muted'}`}>
          {description}
        </p>
      )}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}
