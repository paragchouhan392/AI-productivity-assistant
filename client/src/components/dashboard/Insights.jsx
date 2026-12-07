import {
  CalendarDays,
  Flame,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Zap,
} from "lucide-react";

const icons = {
  up: TrendingUp,
  down: TrendingDown,
  calendar: CalendarDays,
  flame: Flame,
  target: Target,
  zap: Zap,
};

const tones = {
  good: "bg-emerald-500/15 text-emerald-300",
  neutral: "bg-brand-500/15 text-brand-300",
  gentle: "bg-amber-500/15 text-amber-300",
};

export default function Insights({ insights, className = "" }) {
  return (
    <section
      className={`rounded-2xl border border-white/10 bg-surface p-5 ${className}`}
    >
      <div className="flex items-center gap-2">
        <Sparkles size={16} className="text-brand-300" />
        <h3 className="font-semibold">Insights for you</h3>
      </div>

      {insights ? (
        insights.length > 0 ? (
          <ul className="mt-4 space-y-3">
            {insights.map((insight) => {
              const Icon = icons[insight.icon] ?? Sparkles;
              return (
                <li key={insight.text} className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg ${tones[insight.tone]}`}
                  >
                    <Icon size={16} />
                  </span>
                  <p className="text-sm leading-relaxed text-fg-muted">
                    {insight.text}
                  </p>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-fg-muted">
            Log a few days in the planner and personal insights will appear
            here.
          </p>
        )
      ) : (
        <div className="mt-4 space-y-3" aria-hidden>
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-10 animate-pulse rounded-lg bg-white/5" />
          ))}
        </div>
      )}
    </section>
  );
}
