import {
  CalendarDays,
  Clock,
  Target,
  TrendingDown,
  TrendingUp,
  Zap,
} from "lucide-react";
import { formatDuration } from "@/lib/duration";
import AnimatedNumber from "./AnimatedNumber";

function StatCard({ icon: Icon, tint, label, value, sub, badge, children }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-surface p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className={`grid size-8 place-items-center rounded-lg ${tint}`}>
            <Icon size={16} />
          </span>
          <p className="text-xs font-medium uppercase tracking-wider text-fg-subtle">
            {label}
          </p>
        </div>
        {badge}
      </div>
      <p className="mt-3 text-2xl font-semibold">{value}</p>
      {children}
      <p className="mt-1.5 text-xs text-fg-muted">{sub}</p>
    </div>
  );
}

function TrendBadge({ deltaPct }) {
  if (deltaPct === null || deltaPct === undefined) return null;
  const up = deltaPct >= 0;
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
        up
          ? "bg-emerald-500/15 text-emerald-300"
          : "bg-amber-500/15 text-amber-300"
      }`}
    >
      <Icon size={12} />
      {Math.abs(deltaPct)}%
    </span>
  );
}

export default function WeekStats({ week, wow }) {
  const best = week.best_day;
  const bestWeekday = best
    ? new Date(`${best.date}T00:00:00`).toLocaleDateString(undefined, {
        weekday: "long",
      })
    : null;
  const bestDate = best
    ? new Date(`${best.date}T00:00:00`).toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
      })
    : null;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <StatCard
        icon={Clock}
        tint="bg-brand-500/15 text-brand-300"
        label="Focus time"
        badge={<TrendBadge deltaPct={wow?.deltaPct} />}
        value={
          <AnimatedNumber
            value={week.productive_minutes}
            format={(n) => formatDuration(Math.round(n))}
          />
        }
        sub={
          week.active_days > 0
            ? `Avg ${formatDuration(week.avg_productive_minutes_per_active_day)} on active days${
                wow?.deltaPct != null ? " · vs last week" : ""
              }`
            : "Last 7 days. Log some time to get started."
        }
      />

      <StatCard
        icon={Target}
        tint="bg-emerald-500/15 text-emerald-300"
        label="Tasks completed"
        value={
          <>
            <AnimatedNumber value={week.completed_tasks} />
            <span className="text-fg-subtle">/{week.planned_tasks}</span>
          </>
        }
        sub={
          week.planned_tasks > 0
            ? `${week.completion_rate}% of planned tasks this week`
            : "Plan tasks in the Daily Planner"
        }
      >
        <div className="mt-2 h-1.5 rounded-full bg-white/5">
          <div
            className="h-full rounded-full bg-emerald-400 transition-[width] duration-700"
            style={{ width: `${week.completion_rate}%` }}
          />
        </div>
      </StatCard>

      <StatCard
        icon={CalendarDays}
        tint="bg-sky-500/15 text-sky-300"
        label="Active days"
        value={
          <>
            <AnimatedNumber value={week.active_days} />
            <span className="text-fg-subtle">/7</span>
          </>
        }
        sub="Days with time logged this week"
      >
        <div className="mt-2 flex gap-1" aria-hidden>
          {Array.from({ length: 7 }, (_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full ${i < week.active_days ? "bg-sky-400" : "bg-white/10"}`}
            />
          ))}
        </div>
      </StatCard>

      <StatCard
        icon={Zap}
        tint="bg-amber-500/15 text-amber-300"
        label="Best day"
        value={best ? bestWeekday : "—"}
        sub={
          best
            ? `${formatDuration(best.productive_minutes)} focused on ${bestDate}`
            : "Log time to find your best day"
        }
      />
    </div>
  );
}
