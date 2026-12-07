import { useMemo, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getErrorMessage } from "@/api/client";
import { useHeatmap, useOverview, useTrends } from "@/hooks/useDashboard";
import useToday from "@/hooks/useToday";
import { buildAchievements } from "@/lib/achievements";
import { buildInsights, weekOverWeek } from "@/lib/insights";
import SegmentedControl from "@/components/ui/SegmentedControl";
import HeroCard from "@/components/dashboard/HeroCard";
import QuickLinks from "@/components/dashboard/QuickLinks";
import StreakCard from "@/components/dashboard/StreakCard";
import WeekStats from "@/components/dashboard/WeekStats";
import Heatmap from "@/components/dashboard/Heatmap";
import { FocusChart, OutcomesChart } from "@/components/dashboard/TrendCharts";
import TasksDonut from "@/components/dashboard/TasksDonut";
import Insights from "@/components/dashboard/Insights";
import Achievements from "@/components/dashboard/Achievements";

const RANGE_OPTIONS = [
  { value: 7, label: "7 days" },
  { value: 30, label: "30 days" },
  { value: 90, label: "90 days" },
];

function DashboardSkeleton() {
  return (
    <div className="mx-auto max-w-6xl" aria-hidden>
      <div className="h-64 animate-pulse rounded-3xl border border-white/5 bg-surface" />
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-20 animate-pulse rounded-2xl bg-surface" />
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="h-72 animate-pulse rounded-2xl bg-surface" />
        <div className="h-72 animate-pulse rounded-2xl bg-surface lg:col-span-2" />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const today = useToday();
  const [range, setRange] = useState(7);

  const overviewQuery = useOverview();
  const heatmapQuery = useHeatmap();
  const monthTrends = useTrends(30); // for the weekly comparison and the streak row
  const chartTrends = useTrends(range);

  const overview = overviewQuery.data;
  const heatmapDays = heatmapQuery.data?.days;
  const monthSeries = monthTrends.data?.series;

  const wow = useMemo(() => weekOverWeek(monthSeries), [monthSeries]);
  const weekSeries = monthSeries?.slice(-7);

  const insights = useMemo(
    () =>
      overview && heatmapDays
        ? buildInsights({ overview, heatmapDays, wow })
        : undefined,
    [overview, heatmapDays, wow],
  );

  const achievements = useMemo(
    () =>
      overview && heatmapDays
        ? buildAchievements({ overview, heatmapDays })
        : undefined,
    [overview, heatmapDays],
  );

  if (overviewQuery.isPending) return <DashboardSkeleton />;

  if (overviewQuery.isError) {
    return (
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-center">
          <p className="text-sm text-red-300">
            {getErrorMessage(overviewQuery.error)}
          </p>
          <button
            onClick={() => overviewQuery.refetch()}
            className="mt-4 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-fg-muted transition hover:bg-white/5 hover:text-fg"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      <HeroCard name={user.user_name} overview={overview} />
      <QuickLinks overview={overview} />

      {/* Streak and weekly stats */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <StreakCard
          streak={overview.streak}
          weekSeries={weekSeries}
          today={today}
        />
        <div className="lg:col-span-2">
          <WeekStats week={overview.this_week} wow={wow} />
        </div>
      </div>

      {/* Heatmap */}
      <div className="mt-6">
        <Heatmap data={heatmapQuery.data} />
      </div>

      {/* Trends */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Your trends</h2>
        <SegmentedControl
          label="Time range"
          value={range}
          onChange={setRange}
          options={RANGE_OPTIONS}
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <FocusChart
          trends={chartTrends.data}
          range={range}
          className="lg:col-span-2"
        />
        <TasksDonut tasks={overview.tasks} />
        <OutcomesChart
          trends={chartTrends.data}
          range={range}
          className="lg:col-span-2"
        />
        <Insights insights={insights} />
      </div>

      {/* Achievements */}
      <div className="mt-10 pb-8">
        <Achievements items={achievements} />
      </div>
    </div>
  );
}
