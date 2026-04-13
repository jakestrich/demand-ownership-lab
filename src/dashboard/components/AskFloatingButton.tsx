import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import { AskPanel } from "./AskPanel";

export function AskFloatingButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating panel */}
      {open && (
        <div className="fixed bottom-20 right-4 z-50 w-[min(440px,calc(100vw-2rem))] shadow-xl rounded-xl">
          <AskPanel defaultOpen onToggle={(o) => { if (!o) setOpen(false); }} />
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 z-50 h-12 w-12 rounded-full bg-[hsl(var(--gold))] shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
        aria-label="Ask about your data"
      >
        {open ? <X className="h-5 w-5 text-background" /> : <Sparkles className="h-5 w-5 text-background" />}
      </button>
    </>
  );
}
