export function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-8 text-center text-sm text-muted">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} BlogHub &mdash; Blog Management
          Application.
        </p>
      </div>
    </footer>
  );
}
