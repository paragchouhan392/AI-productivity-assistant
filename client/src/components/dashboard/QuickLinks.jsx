import { Link } from "react-router";
import {
  ArrowRight,
  CalendarDays,
  ClipboardList,
  ListTodo,
  StickyNote,
} from "lucide-react";

export default function QuickLinks({ overview }) {
  const { today, tasks, events, notes } = overview;
  const left = today.pending_tasks + today.partially_completed_tasks;

  const tiles = [
    {
      to: "/planner",
      title: "Daily Planner",
      icon: ListTodo,
      tint: "bg-brand-500/15 text-brand-300",
      text:
        today.planned_tasks === 0
          ? "Plan your day"
          : left === 0
            ? "All done for today"
            : `${left} task${left === 1 ? "" : "s"} left today`,
    },
    {
      to: "/tasks",
      title: "Tasks",
      icon: ClipboardList,
      tint: "bg-sky-500/15 text-sky-300",
      alert: tasks.overdue > 0,
      text:
        tasks.overdue > 0
          ? `${tasks.overdue} overdue`
          : tasks.due_this_week > 0
            ? `${tasks.due_this_week} due this week`
            : `${tasks.total} total`,
    },
    {
      to: "/calendar",
      title: "Calendar",
      icon: CalendarDays,
      tint: "bg-emerald-500/15 text-emerald-300",
      text: `${events.today_count} today · ${events.next_7_days_count} this week`,
    },
    {
      to: "/notes",
      title: "Notes",
      icon: StickyNote,
      tint: "bg-amber-500/15 text-amber-300",
      text: `${notes.total} note${notes.total === 1 ? "" : "s"}`,
    },
  ];

  return (
    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {tiles.map(({ to, title, icon: Icon, tint, text, alert }) => (
        <Link
          key={to}
          to={to}
          className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-surface p-4 transition-colors hover:border-brand-500/40"
        >
          <span
            className={`grid size-10 shrink-0 place-items-center rounded-xl ${tint}`}
          >
            <Icon size={20} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-medium">{title}</p>
            <p
              className={`truncate text-sm ${alert ? "text-red-300" : "text-fg-muted"}`}
            >
              {text}
            </p>
          </div>
          <ArrowRight
            size={16}
            className="text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-fg"
          />
        </Link>
      ))}
    </div>
  );
}
