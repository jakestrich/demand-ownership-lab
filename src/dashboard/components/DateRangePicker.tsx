import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, ChevronDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { type DatePreset, PRESET_LABELS } from "../hooks/useDateRange";

const PRESETS: DatePreset[] = [
  "last_7", "this_week", "last_week", "this_month", "last_month",
  "last_30", "last_90", "last_180", "ytd", "last_year", "custom",
];

interface Props {
  preset: DatePreset;
  startDate: Date;
  endDate: Date;
  label: string;
  onPreset: (p: DatePreset) => void;
  onCustomRange: (s: Date, e: Date) => void;
}

export function DateRangePicker({ preset, startDate, endDate, label, onPreset, onCustomRange }: Props) {
  const [open, setOpen] = useState(false);
  const [showCustom, setShowCustom] = useState(preset === "custom");
  const [tempStart, setTempStart] = useState<Date | undefined>(startDate);
  const [tempEnd, setTempEnd] = useState<Date | undefined>(endDate);

  const handlePreset = (p: DatePreset) => {
    if (p === "custom") {
      setShowCustom(true);
      return;
    }
    setShowCustom(false);
    onPreset(p);
    setOpen(false);
  };

  const applyCustom = () => {
    if (tempStart && tempEnd) {
      onCustomRange(tempStart, tempEnd);
      setOpen(false);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          className={cn(
            "flex items-center gap-1.5 h-9 px-3 text-[13px] font-medium rounded-lg border bg-muted text-foreground transition-colors w-full sm:w-auto justify-between sm:justify-start",
            open ? "border-[hsl(var(--gold))]" : "border-border hover:border-muted-foreground"
          )}
        >
          <CalendarIcon className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <span className="truncate">{label}</span>
          <ChevronDown className="h-3 w-3 text-muted-foreground shrink-0" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto p-0 bg-card border-border" sideOffset={8}>
        <div className="flex flex-col sm:flex-row">
          <div className="border-b sm:border-b-0 sm:border-r border-border p-2 sm:w-44 max-h-60 overflow-y-auto">
            {PRESETS.map((p) => (
              <button
                key={p}
                onClick={() => handlePreset(p)}
                className={cn(
                  "w-full text-left text-xs px-3 py-1.5 rounded-md transition-colors",
                  preset === p && p !== "custom"
                    ? "bg-[hsla(43,100%,57%,0.12)] text-[hsl(var(--gold))] font-medium"
                    : "text-foreground hover:bg-secondary"
                )}
              >
                {PRESET_LABELS[p]}
              </button>
            ))}
          </div>

          {showCustom && (
            <div className="p-3 space-y-3">
              <div className="flex gap-2 text-xs text-muted-foreground">
                <div className="flex-1">
                  <p className="mb-1 font-medium">Start</p>
                  <p className="text-foreground">{tempStart ? format(tempStart, "MMM d, yyyy") : "—"}</p>
                </div>
                <div className="flex-1">
                  <p className="mb-1 font-medium">End</p>
                  <p className="text-foreground">{tempEnd ? format(tempEnd, "MMM d, yyyy") : "—"}</p>
                </div>
              </div>
              <Calendar
                mode="range"
                selected={tempStart && tempEnd ? { from: tempStart, to: tempEnd } : undefined}
                onSelect={(range) => { setTempStart(range?.from); setTempEnd(range?.to); }}
                numberOfMonths={1}
                disabled={(date) => date > new Date()}
                className={cn("p-0 pointer-events-auto")}
              />
              <button
                disabled={!tempStart || !tempEnd}
                onClick={applyCustom}
                className="w-full h-8 text-xs font-semibold rounded-lg bg-[hsla(43,100%,57%,0.15)] border border-[hsl(var(--gold))] text-[hsl(var(--gold))] hover:bg-[hsla(43,100%,57%,0.28)] disabled:opacity-40 transition-colors"
              >
                Apply
              </button>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
