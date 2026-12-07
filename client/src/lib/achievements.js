// Computed from the data the dashboard already loads (last 365 days)
export function buildAchievements({ overview, heatmapDays }) {
  const totalMinutes = heatmapDays.reduce((t, d) => t + d.productive_minutes, 0);
  const plannerCompleted = heatmapDays.reduce((t, d) => t + d.completed_tasks, 0);
  const completedTotal = plannerCompleted + overview.tasks.completed;
  const perfectDays = heatmapDays.filter(
    (d) => d.planned_tasks > 0 && d.completed_tasks === d.planned_tasks
  ).length;
  const longest = overview.streak.longest;

  const items = [
    { id: "first", icon: "flag", title: "First step", description: "Complete your first task", value: completedTotal, target: 1 },
    { id: "streak3", icon: "flame", title: "On a roll", description: "Reach a 3-day streak", value: longest, target: 3 },
    { id: "streak7", icon: "trophy", title: "Week warrior", description: "Reach a 7-day streak", value: longest, target: 7 },
    { id: "perfect", icon: "star", title: "Perfect day", description: "Finish every planned task in one day", value: perfectDays > 0 ? 1 : 0, target: 1 },
    { id: "hours", icon: "clock", title: "10 hours logged", description: "Log 10 hours of focused time", value: totalMinutes, target: 600, minutes: true },
    { id: "notes", icon: "note", title: "Idea keeper", description: "Write 5 notes", value: overview.notes.total, target: 5 },
    { id: "streak30", icon: "award", title: "Month master", description: "Reach a 30-day streak", value: longest, target: 30 },
  ];

  return items.map((item) => ({ ...item, unlocked: item.value >= item.target }));
}