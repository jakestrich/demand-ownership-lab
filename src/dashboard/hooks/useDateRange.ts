import { useState, useCallback, useMemo } from "react";
import {
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  startOfYear,
  subDays,
  subWeeks,
  subMonths,
  format,
} from "date-fns";

export interface DateRange {
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
}

export type PresetKey =
  | "last7"
  | "thisWeek"
  | "lastWeek"
  | "last30"
  | "thisMonth"
  | "lastMonth"
  | "last90"
  | "last180"
  | "ytd"
  | "lastYear"
  | "custom";

export interface PresetOption {
  key: PresetKey;
  label: string;
}

export const PRESETS: PresetOption[] = [
  { key: "last7", label: "Last 7 days" },
  { key: "thisWeek", label: "This week" },
  { key: "lastWeek", label: "Last week" },
  { key: "last30", label: "Last 30 days" },
  { key: "thisMonth", label: "This month" },
  { key: "lastMonth", label: "Last month" },
  { key: "last90", label: "Last 90 days" },
  { key: "last180", label: "Last 180 days" },
  { key: "ytd", label: "Year to date" },
  { key: "lastYear", label: "Last year" },
  { key: "custom", label: "Custom" },
];

function fmt(d: Date) {
  return format(d, "yyyy-MM-dd");
}

export function computeRange(key: PresetKey, customStart?: string, customEnd?: string): DateRange {
  const today = new Date();
  switch (key) {
    case "last7":
      return { startDate: fmt(subDays(today, 6)), endDate: fmt(today) };
    case "thisWeek": {
      const s = startOfWeek(today, { weekStartsOn: 1 });
      return { startDate: fmt(s), endDate: fmt(today) };
    }
    case "lastWeek": {
      const prev = subWeeks(today, 1);
      return {
        startDate: fmt(startOfWeek(prev, { weekStartsOn: 1 })),
        endDate: fmt(endOfWeek(prev, { weekStartsOn: 1 })),
      };
    }
    case "last30":
      return { startDate: fmt(subDays(today, 29)), endDate: fmt(today) };
    case "thisMonth":
      return { startDate: fmt(startOfMonth(today)), endDate: fmt(today) };
    case "lastMonth": {
      const prev = subMonths(today, 1);
      return { startDate: fmt(startOfMonth(prev)), endDate: fmt(endOfMonth(prev)) };
    }
    case "last90":
      return { startDate: fmt(subDays(today, 89)), endDate: fmt(today) };
    case "last180":
      return { startDate: fmt(subDays(today, 179)), endDate: fmt(today) };
    case "ytd":
      return { startDate: fmt(startOfYear(today)), endDate: fmt(today) };
    case "lastYear": {
      const ly = new Date(today.getFullYear() - 1, 0, 1);
      return { startDate: fmt(ly), endDate: fmt(new Date(today.getFullYear() - 1, 11, 31)) };
    }
    case "custom":
      return { startDate: customStart ?? fmt(subDays(today, 29)), endDate: customEnd ?? fmt(today) };
    default:
      return { startDate: fmt(subDays(today, 29)), endDate: fmt(today) };
  }
}

export function useDateRange(defaultPreset: PresetKey = "last30") {
  const [preset, setPreset] = useState<PresetKey>(defaultPreset);
  const [customStart, setCustomStart] = useState<string>("");
  const [customEnd, setCustomEnd] = useState<string>("");

  const range = useMemo(
    () => computeRange(preset, customStart, customEnd),
    [preset, customStart, customEnd]
  );

  const selectPreset = useCallback((key: PresetKey) => {
    setPreset(key);
  }, []);

  const setCustomRange = useCallback((start: string, end: string) => {
    setCustomStart(start);
    setCustomEnd(end);
    setPreset("custom");
  }, []);

  return { preset, range, selectPreset, setCustomRange };
}
