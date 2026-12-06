import {
  Award,
  Clock,
  Flag,
  Flame,
  Lock,
  StickyNote,
  Star,
  Trophy,
} from "lucide-react";
import { formatDuration } from "@/lib/duration";

const icons = {
  flag: Flag,
  flame: Flame,
  trophy: Trophy,
  star: Star,
  clock: Clock,
  note: StickyNote,
  award: Award,
};

export default function Achievements({ items }) {
  const unlocked = items ? items.filter((i) => i.unlocked).length : 0;

  return (
    <section>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Achievements</h2>
        {items && (
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-fg-muted">
            {unlocked} of {items.length} unlocked
          </span>
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items
          ? items.map((item) => {
              const Icon = icons[item.icon] ?? Star;
              const percent = Math.min(item.value / item.target, 1) * 100;
              const progress = item.minutes
                ? `${formatDuration(Math.min(item.value, item.target))} / ${formatDuration(item.target)}`
                : `${Math.min(item.value, item.target)} / ${item.target}`;

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-4 transition-colors ${
                    item.unlocked
                      ? "border-brand-500/30 bg-surface"
                      : "border-white/10 bg-surface/60"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`grid size-11 place-items-center rounded-xl ${
                        item.unlocked
                          ? "bg-linear-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-orange-500/25"
                          : "bg-white/5 text-fg-subtle"
                      }`}
                    >
                      <Icon size={22} />
                    </span>
                    {item.unlocked ? (
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                        Unlocked
                      </span>
                    ) : (
                      <Lock size={14} className="text-fg-subtle" />
                    )}
                  </div>

                  <h3
                    className={`mt-3 font-semibold ${item.unlocked ? "" : "text-fg-muted"}`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-fg-subtle">
                    {item.description}
                  </p>

                  {!item.unlocked && (
                    <div className="mt-3">
                      <div className="h-1.5 rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-brand-500 transition-[width] duration-700"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <p className="mt-1.5 text-xs tabular-nums text-fg-subtle">
                        {progress}
                      </p>
                    </div>
                  )}
                </div>
              );
            })
          : Array.from({ length: 4 }, (_, i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-2xl bg-white/5"
                aria-hidden
              />
            ))}
      </div>
    </section>
  );
}
