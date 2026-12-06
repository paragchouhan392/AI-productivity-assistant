import { useEffect, useMemo, useRef, useState } from "react";
import { weekdayLabels } from "@/lib/calendar";
import { formatDuration } from "@/lib/duration";
import { buildHeatmapGrid } from "@/lib/heatmap";

const levelClass = [
  "bg-white/5",
  "bg-brand-500/25",
  "bg-brand-500/50",
  "bg-brand-500",
  "bg-brand-300",
];

const fullDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function Heatmap({ data }) {
  const scrollRef = useRef(null);
  const [hovered, setHovered] = useState(null);

  const dayMap = useMemo(
    () => new Map((data?.days ?? []).map((d) => [d.date, d])),
    [data],
  );
  const grid = useMemo(
    () => (data ? buildHeatmapGrid(data.from, data.to) : null),
    [data],
  );
  const rowLabels = useMemo(() => weekdayLabels(), []);

  // Start scrolled to the most recent weeks
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [data]);

  const activeDays = data
    ? data.days.filter((d) => d.productive_minutes > 0).length
    : 0;
  const totalMinutes = data
    ? data.days.reduce((t, d) => t + d.productive_minutes, 0)
    : 0;

  let info = `${activeDays} active day${activeDays === 1 ? "" : "s"} · ${formatDuration(
    totalMinutes,
  )} focused in the last year`;
  if (hovered) {
    const day = dayMap.get(hovered);
    info = day
      ? `${fullDate(hovered)} · ${formatDuration(day.productive_minutes)} focused${
          day.planned_tasks > 0
            ? ` · ${day.completed_tasks} of ${day.planned_tasks} planned tasks done`
            : ""
        }`
      : `${fullDate(hovered)} · No activity`;
  }

  const template = grid
    ? `24px repeat(${grid.columns}, minmax(0, 1fr))`
    : undefined;

  return (
    <section className="rounded-2xl border border-white/10 bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold">Your year at a glance</h2>
          <p className="mt-0.5 text-sm text-fg-muted">
            Every square is a day. The more you log, the brighter it gets.
          </p>
        </div>
      </div>

      {!grid ? (
        <div
          className="mt-5 h-36 animate-pulse rounded-xl bg-white/5"
          aria-hidden
        />
      ) : (
        <>
          <div ref={scrollRef} className="mt-5 overflow-x-auto pb-2">
            <div
              role="img"
              aria-label={`Activity heatmap: ${activeDays} active days in the last year`}
              style={{ minWidth: grid.columns * 14 + 28 }}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Month labels */}
              <div
                className="grid gap-[3px] text-[10px] text-fg-subtle"
                style={{ gridTemplateColumns: template }}
              >
                <span />
                {grid.labels.map((label, i) => (
                  <span key={i} className="h-4 whitespace-nowrap leading-4">
                    {label}
                  </span>
                ))}
              </div>

              {/* Cells (weekday labels first, then one column per week) */}
              <div
                className="mt-1 grid grid-flow-col grid-rows-7 gap-[3px]"
                style={{ gridTemplateColumns: template }}
              >
                {rowLabels.map((label, i) => (
                  <span
                    key={`label-${i}`}
                    className="self-center text-[10px] leading-none text-fg-subtle"
                  >
                    {i % 2 === 1 ? label : ""}
                  </span>
                ))}

                {grid.cells.map((date, i) =>
                  date === null ? (
                    <span key={`pad-${i}`} />
                  ) : (
                    <div
                      key={date}
                      aria-hidden
                      onMouseEnter={() => setHovered(date)}
                      className={`aspect-square rounded-[3px] ${
                        levelClass[dayMap.get(date)?.level ?? 0]
                      } ${date === data.to ? "ring-1 ring-white/50" : ""}`}
                    />
                  ),
                )}
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <p className="text-fg-muted" aria-live="polite">
              {info}
            </p>
            <div
              className="flex items-center gap-1.5 text-fg-subtle"
              aria-hidden
            >
              Less
              {levelClass.map((cls) => (
                <span key={cls} className={`size-3 rounded-[3px] ${cls}`} />
              ))}
              More
            </div>
          </div>
        </>
      )}
    </section>
  );
}
