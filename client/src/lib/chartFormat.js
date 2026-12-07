const toLocal = (date) => new Date(`${date}T00:00:00`);

export const axisLabel = (date, range) =>
  toLocal(date).toLocaleDateString(
    undefined,
    range <= 7 ? { weekday: "short" } : { day: "numeric", month: "short" }
  );

export const fullDate = (date) =>
  toLocal(date).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

export const hoursTick = (minutes) =>
  minutes === 0 ? "0" : `${Math.round((minutes / 60) * 10) / 10}h`;