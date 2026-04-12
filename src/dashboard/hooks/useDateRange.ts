import { useState, useMemo, useCallback } from "react";
import {
  subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth,
  subMonths, subWeeks, startOfYear, subYears, format,
} from "date-fns";

export type DatePreset =
  | "last_7" | "this_week" | "last_week" | "this_month"
  | "last_month" | "last_30" | "last_90" | "last_180"
  | "ytd" | "last_year" | "custom";

export const PRESET_LABELS: Record<DatePreset, string> = {
  last_7: "Last 7 days",
  this_week: "This week",
  last_week: "Last week",
  this_month: "This month",
  last_month: "Last month",
  last_30: "Last 30 days",
  last_90: "Last 90 days",
  last_180: "Last 180 days",
  ytd: "Year to date",
  last_year: "Last year",
  custom: "Custom",
};

function computeRange(preset: DatePreset): { start: Date; end: Date } {
  const today = new Date();
  switch (preset) {
    case "last_7":
      return { start: subDays(today, 7), end: today };
    case "this_week":
      return { start: startOfWeek(today, { weekStartsOn: 1 }), end: endOfWeek(today, { weekStartsOn: 1 }) };
    case "last_week": {
      const lw = subWeeks(today, 1);
      return { start: startOfWeek(lw, { weekStartsOn: 1 }), end: endOfWeek(lw, { weekStartsOn: 1 }) };
    }
    case "this_month":
      return { start: startOfMonth(today), end: today };
    case "last_month": {
      const lm = subMonths(today, 1);
      return { start: startOfMonth(lm), end: endOfMonth(lm) };
    }
    case "last_30":
      return { start: subDays(today, 30), end: today };
    case "last_90":
      return { start: subDays(today, 90), end: today };
    case "last_180":
      return { start: subDays(today, 180), end: today };
    case "ytd":
      return { start: startOfYear(today), end: today };
    case "last_year": {
      const ly = subYears(today, 1);
      return { start: startOfYear(ly), end: endOfMonth(subMonths(startOfYear(today), 1)) };
    }
    default:
      return { start: subDays(today, 30), end: today };
  }
}

export function useDateRange(defaultPreset: DatePreset = "last_30") {
  const [preset, setPresetState] = useState<DatePreset>(defaultPreset);
  const [customStart, setCustomStart] = useState<Date | undefined>();
  const [customEnd, setCustomEnd] = useState<Date | undefined>();

  const { startDate, endDate } = useMemo(() => {
    if (preset === "custom" && customStart && customEnd) {
      return { startDate: customStart, endDate: customEnd };
    }
    const r = computeRange(preset);
    return { startDate: r.start, endDate: r.end };
  }, [preset, customStart, customEnd]);

  const setPreset = useCallback((p: DatePreset) => {
    setPresetState(p);
  }, []);

  const setCustomRange = useCallback((start: Date, end: Date) => {
    setCustomStart(start);
    setCustomEnd(end);
    setPresetState("custom");
  }, []);

  const startStr = format(startDate, "yyyy-MM-dd");
  const endStr = format(endDate, "yyyy-MM-dd");

  return {
    preset, startDate, endDate, startStr, endStr,
    setPreset, setCustomRange,
    label: preset === "custom"
      ? `${format(startDate, "MMM d")} – ${format(endDate, "MMM d, yyyy")}`
      : PRESET_LABELS[preset],
  };
}
