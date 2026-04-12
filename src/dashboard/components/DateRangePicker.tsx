import { useState, useRef, useEffect } from "react";
import { format, parse } from "date-fns";
import { CalendarIcon, ChevronDown } from "lucide-react";
import { PRESETS, type PresetKey, type DateRange } from "../hooks/useDateRange";

interface DateRangePickerProps {
  preset: PresetKey;
  range: DateRange;
  onPresetChange: (key: PresetKey) => void;
  onCustomRange: (start: string, end: string) => void;
}

export function DateRangePicker({ preset, range, onPresetChange, onCustomRange }: DateRangePickerProps) {
  const [open, setOpen] = useState(false);
  const [showCustom, setShowCustom] = useState(preset === "custom");
  const [tempStart, setTempStart] = useState(range.startDate);
  const [tempEnd, setTempEnd] = useState(range.endDate);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const activeLabel = PRESETS.find((p) => p.key === preset)?.label ?? "Last 30 days";

  function formatDisplay() {
    try {
      const s = parse(range.startDate, "yyyy-MM-dd", new Date());
      const e = parse(range.endDate, "yyyy-MM-dd", new Date());
      return `${format(s, "MMM d")} – ${format(e, "MMM d, yyyy")}`;
    } catch {
      return `${range.startDate} – ${range.endDate}`;
    }
  }

  function handleSelect(key: PresetKey) {
    if (key === "custom") {
      setShowCustom(true);
      setTempStart(range.startDate);
      setTempEnd(range.endDate);
    } else {
      setShowCustom(false);
      onPresetChange(key);
      setOpen(false);
    }
  }

  function applyCustom() {
    if (tempStart && tempEnd) {
      onCustomRange(tempStart, tempEnd);
      setOpen(false);
    }
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-card text-sm text-foreground hover:bg-secondary transition-colors"
      >
        <CalendarIcon className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="hidden sm:inline text-muted-foreground">{activeLabel}:</span>
        <span className="font-medium tabular-nums">{formatDisplay()}</span>
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 z-50 w-64 rounded-lg border border-border bg-card shadow-lg overflow-hidden">
          <div className="max-h-[320px] overflow-y-auto">
            {PRESETS.map((p) => (
              <button
                key={p.key}
                onClick={() => handleSelect(p.key)}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                  preset === p.key
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {showCustom && (
            <div className="border-t border-border p-3 space-y-3">
              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground font-medium">Start Date</label>
                <input
                  type="date"
                  value={tempStart}
                  onChange={(e) => setTempStart(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-md border border-border bg-secondary text-sm text-foreground"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground font-medium">End Date</label>
                <input
                  type="date"
                  value={tempEnd}
                  onChange={(e) => setTempEnd(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-md border border-border bg-secondary text-sm text-foreground"
                />
              </div>
              <button
                onClick={applyCustom}
                className="w-full py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Apply
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
