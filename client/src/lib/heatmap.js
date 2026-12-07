import { WEEK_STARTS_ON, weekdayOf } from "./calendar";
import { addDays, daysBetween } from "./date";

const monthShort = (dateStr) => {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(undefined, {
    month: "short",
    timeZone: "UTC",
  });
};

// cells fill column by column (one column = one week); null = padding before `from`
export function buildHeatmapGrid(from, to) {
  const offset = (weekdayOf(from) - WEEK_STARTS_ON + 7) % 7;
  const total = daysBetween(from, to) + 1;
  const columns = Math.ceil((offset + total) / 7);
  const cells = [
    ...Array(offset).fill(null),
    ...Array.from({ length: total }, (_, i) => addDays(from, i)),
  ];

  // Month names above the first column of each new month
  const labels = Array(columns).fill("");
  let lastMonth = null;
  let lastLabelCol = -10;
  for (let col = 0; col < columns; col++) {
    const first = cells.slice(col * 7, col * 7 + 7).find(Boolean);
    if (!first) continue;
    const month = first.slice(0, 7);
    if (month === lastMonth) continue;
    if (col - lastLabelCol < 3) labels[lastLabelCol] = ""; // avoid crowded labels
    labels[col] = monthShort(first);
    lastLabelCol = col;
    lastMonth = month;
  }

  return { columns, cells, labels };
}