import { Check, Flame } from "lucide-react";
import { nextMilestone, streakCaption } from "@/lib/motivation";
import AnimatedNumber from "./AnimatedNumber";

const initial = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    weekday: "narrow",
  });

export default function StreakCard({ streak, weekSeries, today }) {
  const { current, longest } = streak;
  const active = current > 0;
  const next = nextMilestone(current);

  return (
    <section className="rounded-2xl border border-white/10 bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-wider text-fg-subtle">
          Current streak
        </p>
        <span className="text-xs text-fg-subtle">
          Best: {longest} day{longest === 1 ? "" : "s"}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <span
          className={`grid size-14 shrink-0 place-items-center rounded-2xl ${
            active
              ? "bg-linear-to-br from-orange-400 to-rose-500 text-white shadow-lg shadow-orange-500/30"
              : "bg-white/5 text-fg-subtle"
          }`}
        >
          <Flame size={28} />
        </span>
        <div>
          <p className="text-4xl font-bold leading-none">
            <AnimatedNumber value={current} />
            <span className="ml-2 text-base font-medium text-fg-muted">
              day{current === 1 ? "" : "s"}
            </span>
          </p>
          <p className="mt-1.5 text-sm text-fg-muted">
            {streakCaption(current, longest)}
          </p>
        </div>
      </div>

      {/* Last 7 days */}
      <div className="mt-5 grid grid-cols-7 gap-1.5" aria-label="Last 7 days">
        {weekSeries
          ? weekSeries.map((day) => {
              const logged = day.productive_minutes > 0;
              return (
                <div key={day.date} className="text-center">
                  <div
                    className={`mx-auto grid size-8 place-items-center rounded-full ${
                      logged ? "bg-brand-500 text-white" : "bg-white/5"
                    } ${
                      day.date === today
                        ? "ring-2 ring-brand-400/60 ring-offset-2 ring-offset-surface"
                        : ""
                    }`}
                  >
                    {logged && <Check size={14} strokeWidth={3} />}
                  </div>
                  <p className="mt-1 text-[10px] text-fg-subtle">
                    {initial(day.date)}
                  </p>
                </div>
              );
            })
          : Array.from({ length: 7 }, (_, i) => (
              <div
                key={i}
                className="mx-auto size-8 animate-pulse rounded-full bg-white/5"
              />
            ))}
      </div>

      {/* Next milestone */}
      <div className="mt-5 border-t border-line pt-4">
        {next ? (
          <>
            <div className="flex items-center justify-between text-xs">
              <span className="text-fg-muted">
                {next - current} more day{next - current === 1 ? "" : "s"} to a{" "}
                {next}-day streak
              </span>
              <span className="tabular-nums text-fg-subtle">
                {current}/{next}
              </span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-white/5">
              <div
                className="h-full rounded-full bg-linear-to-r from-orange-400 to-rose-500 transition-[width] duration-700"
                style={{ width: `${(current / next) * 100}%` }}
              />
            </div>
          </>
        ) : (
          <p className="text-sm text-fg-muted">
            You&rsquo;ve passed every streak milestone. Legendary.
          </p>
        )}
      </div>
    </section>
  );
}
