import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchHeatmap, fetchOverview, fetchTrends } from "@/api/dashboard";

export function useOverview() {
  return useQuery({
    queryKey: ["dashboard", "overview"],
    queryFn: fetchOverview,
    refetchOnWindowFocus: true,
  });
}

export function useHeatmap() {
  return useQuery({
    queryKey: ["dashboard", "heatmap"],
    queryFn: () => fetchHeatmap(),
  });
}

export function useTrends(range) {
  return useQuery({
    queryKey: ["dashboard", "trends", range],
    queryFn: () => fetchTrends(range),
    placeholderData: keepPreviousData,
  });
}