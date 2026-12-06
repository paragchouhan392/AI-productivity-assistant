import { weekdayOf } from "./calendar";
import { formatDuration } from "./duration";

const longWeekday = (index) =>
  // 1 Jan 2023 was a Sunday
  new Date(Date.UTC(2023, 0, 1 + index)).toLocaleDateString(undefined, {
    weekday: "long",
    timeZone: "UTC",
  });

// Compares the last 7 days with the 7 before (needs 14+ days of series)
export function weekOverWeek(series) {
  if (!series || series.length < 14) return null;

  const sum = (items) => items.reduce((total, d) => total + d.productive_minutes, 0);
  const last = sum(series.slice(-7));
  const prev = sum(series.slice(-14, -7));

  return {
    last,
    prev,
    deltaPct: prev > 0 ? Math.round(((last - prev) / prev) * 100) : null,
  };
}

// Short, encouraging observations. tone: good | neutral | gentle
export function buildInsights({ overview, heatmapDays, wow }) {
  const out = [];
  const week = overview.this_week;
  const streak = overview.streak;

  if (wow && wow.deltaPct !== null) {
    if (wow.deltaPct >= 10) {
      out.push({
        icon: "up",
        tone: "good",
        text: `You focused ${wow.deltaPct}% more than the week before. Keep that momentum.`,
      });
    } else if (wow.deltaPct <= -10) {
      out.push({
        icon: "down",
        tone: "gentle",
        text: `Focus time is down ${Math.abs(wow.deltaPct)}% from last week. One short session today gets you back on track.`,
      });
    } else {
      out.push({
        icon: "target",
        tone: "neutral",
        text: "Your focus time is steady compared to last week. Consistency is a real strength.",
      });
    }
  } else if (wow && wow.prev === 0 && wow.last > 0) {
    out.push({
      icon: "up",
      tone: "good",
      text: `You've logged ${formatDuration(wow.last)} in the last 7 days. A great start.`,
    });
  }

  const activeDays = heatmapDays.filter((d) => d.productive_minutes > 0).length;
  if (activeDays >= 5) {
    const byWeekday = Array(7).fill(0);
    for (const day of heatmapDays) byWeekday[weekdayOf(day.date)] += day.productive_minutes;
    const best = byWeekday.indexOf(Math.max(...byWeekday));
    if (byWeekday[best] > 0) {
      out.push({
        icon: "calendar",
        tone: "neutral",
        text: `${longWeekday(best)} is your most productive day of the week.`,
      });
    }
  }

  if (week.planned_tasks >= 3) {
    if (week.completion_rate >= 80) {
      out.push({
        icon: "target",
        tone: "good",
        text: `You finished ${week.completion_rate}% of your planned tasks this week. Excellent follow-through.`,
      });
    } else if (week.completion_rate < 50) {
      out.push({
        icon: "zap",
        tone: "gentle",
        text: `You finished ${week.completion_rate}% of your planned tasks this week. Planning a little less can make wins easier.`,
      });
    } else {
      out.push({
        icon: "target",
        tone: "neutral",
        text: `You completed ${week.completed_tasks} of ${week.planned_tasks} planned tasks this week.`,
      });
    }
  }

  if (week.extra_tasks > 0) {
    out.push({
      icon: "zap",
      tone: "good",
      text: `You also handled ${week.extra_tasks} extra task${
        week.extra_tasks === 1 ? "" : "s"
      } beyond your plan. That's real flexibility.`,
    });
  }

  if (streak.current >= 3) {
    out.push({
      icon: "flame",
      tone: "good",
      text: `${streak.current} days in a row. Small, steady effort adds up.`,
    });
  }

  return out.slice(0, 4);
}