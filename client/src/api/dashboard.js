import api from "./client";

export const fetchOverview = async () => {
  const { data } = await api.get("/dashboard/overview");
  return data;
};

// No dates = the last 365 days
export const fetchHeatmap = async ({ from, to } = {}) => {
  const { data } = await api.get("/dashboard/heatmap", { params: { from, to } });
  return data; // { from, to, levels, days: [{ date, productive_minutes, completed_tasks, planned_tasks, level }] }
};

export const fetchTrends = async (range = 7) => {
  const { data } = await api.get("/dashboard/trends", { params: { range } });
  return data; // { range, from, to, series, totals }
};