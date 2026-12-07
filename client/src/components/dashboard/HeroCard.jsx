import { Link } from "react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { formatDuration } from "@/lib/duration";
import { greeting, heroMessage } from "@/lib/motivation";
import AnimatedNumber from "./AnimatedNumber";
import ProgressRing from "./ProgressRing";

export default function HeroCard({ name, overview }) {
  const { today } = overview;
  const message = heroMessage(overview);
  const planned = today.planned_tasks;

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface p-6 sm:p-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-brand-600/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 right-10 size-72 rounded-full bg-violet-600/20 blur-3xl"
      />

      <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-brand-300">
            <Sparkles size={14} />
            {greeting(name)}
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {message.headline}
          </h1>
          <p className="mt-3 text-fg-muted">{message.sub}</p>

          <Link
            to={message.cta.to}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-500"
          >
            {message.cta.label}
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="flex shrink-0 flex-col items-center gap-3">
          <ProgressRing percent={planned > 0 ? today.completion_rate : 0}>
            <div>
              <p className="text-3xl font-bold">
                <AnimatedNumber value={today.completed_tasks} />
                <span className="text-fg-subtle">/{planned}</span>
              </p>
              <p className="text-xs text-fg-subtle">tasks done</p>
            </div>
          </ProgressRing>

          <p className="text-center text-sm text-fg-muted">
            <span className="font-semibold text-fg">
              {formatDuration(today.productive_minutes)}
            </span>{" "}
            focused today
            {today.alloted_minutes > 0 &&
              ` of ${formatDuration(today.alloted_minutes)} planned`}
          </p>
        </div>
      </div>
    </section>
  );
}
