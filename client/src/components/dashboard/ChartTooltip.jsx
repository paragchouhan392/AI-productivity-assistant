// rows(point) -> [{ label, value, color }]
export default function ChartTooltip({ active, payload, rows }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;

  return (
    <div className="rounded-lg border border-white/10 bg-surface-2 px-3 py-2 text-xs shadow-xl">
      <p className="mb-1.5 font-medium text-fg">{point.fullDate}</p>
      <div className="space-y-1">
        {rows(point).map((row) => (
          <p
            key={row.label}
            className="flex items-center justify-between gap-6 text-fg-muted"
          >
            <span className="flex items-center gap-2">
              <span
                className="size-2 rounded-full"
                style={{ background: row.color }}
              />
              {row.label}
            </span>
            <span className="font-medium tabular-nums text-fg">
              {row.value}
            </span>
          </p>
        ))}
      </div>
    </div>
  );
}
