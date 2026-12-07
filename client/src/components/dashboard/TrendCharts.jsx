import { useMemo } from "react";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { axisLabel, fullDate, hoursTick } from "@/lib/chartFormat";
import { formatDuration } from "@/lib/duration";
import ChartCard from "./ChartCard";
import ChartTooltip from "./ChartTooltip";

const GRID = "rgba(255,255,255,0.06)";
const TICK = { fill: "#70759a", fontSize: 12 };

const FOCUS = "#818cf8";
const PLANNED = "#a3a8c8";
const DONE = "#34d399";
const PARTIAL = "#818cf8";
const PENDING = "rgba(255,255,255,0.22)";

function EmptyOverlay({ children }) {
  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center">
      <p className="max-w-xs rounded-xl bg-surface/90 px-4 py-3 text-center text-sm text-fg-muted">
        {children}
      </p>
    </div>
  );
}

function ChartSkeleton() {
  return (
    <div className="h-full animate-pulse rounded-xl bg-white/5" aria-hidden />
  );
}

export function FocusChart({ trends, range, className = "" }) {
  const data = useMemo(
    () =>
      (trends?.series ?? []).map((d) => ({
        label: axisLabel(d.date, range),
        fullDate: fullDate(d.date),
        planned: d.alloted_minutes,
        focused: d.productive_minutes,
      })),
    [trends, range],
  );

  const totals = trends?.totals;
  const empty =
    totals && totals.productive_minutes === 0 && totals.alloted_minutes === 0;

  return (
    <ChartCard
      title="Focus time"
      className={className}
      subtitle={
        totals
          ? `${totals.productive_time} focused · ${totals.active_days} active days`
          : "Loading…"
      }
      legend={[
        { label: "Focused", color: FOCUS },
        { label: "Planned", color: PLANNED, dashed: true },
      ]}
    >
      <div className="relative h-64">
        {trends ? (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={data}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="focusGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={FOCUS} stopOpacity={0.5} />
                  <stop offset="100%" stopColor={FOCUS} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis
                dataKey="label"
                tick={TICK}
                axisLine={false}
                tickLine={false}
                interval="preserveStartEnd"
                minTickGap={24}
              />
              <YAxis
                tick={TICK}
                axisLine={false}
                tickLine={false}
                width={40}
                tickFormatter={hoursTick}
                allowDecimals
              />
              <Tooltip
                cursor={{ stroke: "rgba(255,255,255,0.15)" }}
                content={
                  <ChartTooltip
                    rows={(p) => [
                      {
                        label: "Focused",
                        value: formatDuration(p.focused),
                        color: FOCUS,
                      },
                      {
                        label: "Planned",
                        value: formatDuration(p.planned),
                        color: PLANNED,
                      },
                    ]}
                  />
                }
              />
              <Line
                type="monotone"
                dataKey="planned"
                stroke={PLANNED}
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                isAnimationActive={false}
              />
              <Area
                type="monotone"
                dataKey="focused"
                stroke={FOCUS}
                strokeWidth={2.5}
                fill="url(#focusGradient)"
                dot={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        ) : (
          <ChartSkeleton />
        )}

        {empty && (
          <EmptyOverlay>
            Nothing logged in this period yet. Log a day in the planner and your
            focus time shows up here.
          </EmptyOverlay>
        )}
      </div>
    </ChartCard>
  );
}

export function OutcomesChart({ trends, range, className = "" }) {
  const data = useMemo(
    () =>
      (trends?.series ?? []).map((d) => ({
        label: axisLabel(d.date, range),
        fullDate: fullDate(d.date),
        completed: d.completed_tasks,
        partial: d.partially_completed_tasks,
        pending: d.pending_tasks,
      })),
    [trends, range],
  );

  const totals = trends?.totals;
  const empty = totals && totals.planned_tasks === 0;

  return (
    <ChartCard
      title="Task outcomes"
      className={className}
      subtitle={
        totals
          ? `${totals.completed_tasks} of ${totals.planned_tasks} planned tasks completed (${totals.completion_rate}%)`
          : "Loading…"
      }
      legend={[
        { label: "Completed", color: DONE },
        { label: "In progress", color: PARTIAL },
        { label: "Pending", color: PENDING },
      ]}
    >
      <div className="relative h-64">
        {trends ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
              barCategoryGap="22%"
            >
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis
                dataKey="label"
                tick={TICK}
                axisLine={false}
                tickLine={false}
                interval="preserveStartEnd"
                minTickGap={24}
              />
              <YAxis
                tick={TICK}
                axisLine={false}
                tickLine={false}
                width={28}
                allowDecimals={false}
              />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.04)" }}
                content={
                  <ChartTooltip
                    rows={(p) => [
                      { label: "Completed", value: p.completed, color: DONE },
                      {
                        label: "In progress",
                        value: p.partial,
                        color: PARTIAL,
                      },
                      { label: "Pending", value: p.pending, color: PENDING },
                    ]}
                  />
                }
              />
              <Bar dataKey="completed" stackId="tasks" fill={DONE} />
              <Bar dataKey="partial" stackId="tasks" fill={PARTIAL} />
              <Bar
                dataKey="pending"
                stackId="tasks"
                fill={PENDING}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ChartSkeleton />
        )}

        {empty && (
          <EmptyOverlay>No planned tasks in this period yet.</EmptyOverlay>
        )}
      </div>
    </ChartCard>
  );
}
