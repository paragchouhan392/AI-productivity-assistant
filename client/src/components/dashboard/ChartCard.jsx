export default function ChartCard({
  title,
  subtitle,
  legend = [],
  className = "",
  children,
}) {
  return (
    <section
      className={`rounded-2xl border border-white/10 bg-surface p-5 ${className}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-sm text-fg-muted">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-fg-subtle">
          {legend.map((item) => (
            <span key={item.label} className="flex items-center gap-1.5">
              {item.dashed ? (
                <span
                  className="h-0 w-3 border-t-2 border-dashed"
                  style={{ borderColor: item.color }}
                />
              ) : (
                <span
                  className="size-2 rounded-full"
                  style={{ background: item.color }}
                />
              )}
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4">{children}</div>
    </section>
  );
}
