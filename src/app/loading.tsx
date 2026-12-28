export default function Loading() {
  return (
    <section
      aria-label="Memuat halaman"
      className="flex flex-1 items-center justify-center bg-canvas py-28"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <div
          className="h-10 w-10 rotate-45 border-2 border-copper animate-pulse"
          aria-hidden="true"
        />
        <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
          Memuat Portal...
        </p>
      </div>
    </section>
  );
}
