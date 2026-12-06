import { Link } from "react-router";
import ChartCard from "./ChartCard";

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function TasksDonut({ tasks, className = "" }) {
  const segments = [
    { label: "Completed", value: tasks.completed, color: "#34d399" },
    { label: "In progress", value: tasks.in_progress, color: "#818cf8" },
    { label: "Pending", value: tasks.pending, color: "rgba(255,255,255,0.25)" },
  ];

  const gap = segments.filter((s) => s.value > 0).length > 1 ? 3 : 0;
  let offset = 0;

  return (
    <ChartCard
      title="Your tasks"
      subtitle="Across the Tasks page"
      className={className}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative size-40">
          <svg viewBox="0 0 140 140" className="-rotate-90" aria-hidden>
            <circle
              cx="70"
              cy="70"
              r={RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="14"
            />
            {tasks.total > 0 &&
              segments.map((segment) => {
                if (segment.value === 0) return null;
                const length = (segment.value / tasks.total) * CIRCUMFERENCE;
                const drawn = Math.max(length - gap, 0);
                const circle = (
                  <circle
                    key={segment.label}
                    cx="70"
                    cy="70"
                    r={RADIUS}
                    fill="none"
                    stroke={segment.color}
                    strokeWidth="14"
                    strokeDasharray={`${drawn} ${CIRCUMFERENCE - drawn}`}
                    strokeDashoffset={-offset}
                  />
                );
                offset += length;
                return circle;
              })}
          </svg>

          <div className="absolute inset-0 grid place-items-center text-center">
            {tasks.total > 0 ? (
              <div>
                <p className="text-3xl font-bold tabular-nums">
                  {tasks.completion_percentage}%
                </p>
                <p className="text-xs text-fg-subtle">completed</p>
              </div>
            ) : (
              <p className="px-6 text-xs text-fg-subtle">No tasks yet</p>
            )}
          </div>
        </div>

        {tasks.total > 0 ? (
          <ul className="w-full space-y-2 text-sm">
            {segments.map((segment) => (
              <li
                key={segment.label}
                className="flex items-center justify-between text-fg-muted"
              >
                <span className="flex items-center gap-2">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ background: segment.color }}
                  />
                  {segment.label}
                </span>
                <span className="font-medium tabular-nums text-fg">
                  {segment.value}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <Link
            to="/tasks"
            className="text-sm font-medium text-brand-400 hover:underline"
          >
            Add your first task
          </Link>
        )}
      </div>
    </ChartCard>
  );
}
