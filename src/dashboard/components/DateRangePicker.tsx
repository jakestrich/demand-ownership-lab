import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useClient } from "@/contexts/ClientContext";
import { useIsMobile } from "@/hooks/use-mobile";

export function DateRangePicker() {
  const { dateRange, setDateRange } = useClient();
  const [from, setFrom] = useState<Date | undefined>(new Date(dateRange.start_date));
  const [to, setTo] = useState<Date | undefined>(new Date(dateRange.end_date));
  const isMobile = useIsMobile();

  const handleSelect = (range: { from?: Date; to?: Date } | undefined) => {
    if (range?.from) setFrom(range.from);
    if (range?.to) setTo(range.to);
    if (range?.from && range?.to) {
      setDateRange({
        start_date: format(range.from, "yyyy-MM-dd"),
        end_date: format(range.to, "yyyy-MM-dd"),
      });
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "justify-start text-left font-normal h-9 text-sm",
            "bg-secondary border-border text-foreground",
            isMobile ? "w-9 px-0 justify-center" : "px-3"
          )}
        >
          <CalendarIcon className={cn("h-4 w-4 text-muted-foreground", !isMobile && "mr-2")} />
          {!isMobile && (
            <span>
              {from && to
                ? `${format(from, "MMM d")} – ${format(to, "MMM d, yyyy")}`
                : "Select dates"}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="end">
        <Calendar
          mode="range"
          selected={{ from, to }}
          onSelect={handleSelect as any}
          numberOfMonths={isMobile ? 1 : 2}
          className="p-3 pointer-events-auto"
        />
      </PopoverContent>
    </Popover>
  );
}
