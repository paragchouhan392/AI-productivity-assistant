import { formatDuration } from "./duration";

export const MILESTONES = [3, 7, 14, 30, 60, 100, 200, 365];

export const nextMilestone = (current) => MILESTONES.find((m) => m > current) ?? null;

export function greeting(name, now = new Date()) {
  const hour = now.getHours();
  const part =
    hour < 5
      ? "Up late"
      : hour < 12
        ? "Good morning"
        : hour < 17
          ? "Good afternoon"
          : "Good evening";
  return `${part}, ${name}`;
}

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

export function hasAnyActivity(overview) {
  const { today, streak, tasks, this_week: week } = overview;
  return (
    streak.longest > 0 ||
    tasks.total > 0 ||
    today.planned_tasks > 0 ||
    today.productive_minutes > 0 ||
    week.active_days > 0
  );
}

// The headline, supporting line and button shown in the hero
export function heroMessage(overview) {
  const { today, streak } = overview;
  const planned = today.planned_tasks;
  const done = today.completed_tasks;
  const left = planned - done;
  const logged = formatDuration(today.productive_minutes);

  if (!hasAnyActivity(overview)) {
    return {
      headline: "Let's get your first day going",
      sub: "Plan one small task today. That's all it takes to start a streak.",
      cta: { label: "Plan your day", to: "/planner" },
    };
  }

  if (planned === 0 && today.productive_minutes === 0) {
    return streak.current > 0
      ? {
          headline: `Keep your ${plural(streak.current, "day")} streak alive`,
          sub: "Plan something for today and log a little time before the day ends.",
          cta: { label: "Plan today", to: "/planner" },
        }
      : {
          headline: "A fresh day, a fresh start",
          sub: "Add your first task and give it some time. Small steps count.",
          cta: { label: "Plan today", to: "/planner" },
        };
  }

  if (planned === 0) {
    return {
      headline: "You're already on the board today",
      sub: `You logged ${logged} on extra tasks. Plan tomorrow tonight to stay a step ahead.`,
      cta: { label: "Open planner", to: "/planner" },
    };
  }

  if (done === planned) {
    return {
      headline: "Everything planned is done. Great work.",
      sub: `You focused for ${logged} today${
        streak.current > 1 ? ` and your streak is now ${plural(streak.current, "day")}` : ""
      }. Take a moment to enjoy that.`,
      cta: { label: "Review your day", to: "/planner" },
    };
  }

  if (done > 0) {
    return {
      headline: `${plural(left, "task")} to go. You're ${today.completion_rate}% there.`,
      sub: `You've logged ${logged} so far. Keep the momentum going.`,
      cta: { label: "Continue", to: "/planner" },
    };
  }

  if (today.productive_minutes > 0) {
    return {
      headline: "You've started. That's the hardest part.",
      sub: `${logged} logged so far, with ${plural(left, "task")} still planned.`,
      cta: { label: "Keep going", to: "/planner" },
    };
  }

  return {
    headline: "Your plan is ready. Take the first step.",
    sub: `${plural(planned, "task")} planned for ${formatDuration(
      today.alloted_minutes
    )}. Start with the easiest one.`,
    cta: { label: "Open planner", to: "/planner" },
  };
}

export function streakCaption(current, longest) {
  if (current === 0) return "Log some time today to start a new streak.";
  if (current >= longest) return "Your longest streak yet. Keep it going.";
  const gap = longest - current;
  return `${plural(gap, "day")} away from matching your best.`;
}