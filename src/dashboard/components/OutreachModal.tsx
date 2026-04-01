import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Loader2 } from "lucide-react";

interface OutreachModalProps {
  open: boolean;
  onClose: () => void;
  contactCount: number;
  onSend: (method: "hubspot_sequence" | "linkedin_connection", message: string) => void;
  isPending: boolean;
}

export function OutreachModal({ open, onClose, contactCount, onSend, isPending }: OutreachModalProps) {
  const [method, setMethod] = useState<"hubspot_sequence" | "linkedin_connection">("hubspot_sequence");
  const [message, setMessage] = useState(
    "Hi {{first_name}}, I noticed {{company}} is making moves in the life sciences space. I'd love to connect and share how we're helping similar companies accelerate their growth. Would you be open to a quick chat?"
  );

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Choose outreach method</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <RadioGroup
            value={method}
            onValueChange={(v) => setMethod(v as typeof method)}
            className="space-y-2"
          >
            <div className="flex items-center space-x-3 rounded-lg border border-border p-3 hover:bg-accent/50 cursor-pointer">
              <RadioGroupItem value="hubspot_sequence" id="hubspot" />
              <Label htmlFor="hubspot" className="cursor-pointer flex-1">
                <span className="font-medium">HubSpot Sequence</span>
                <p className="text-xs text-muted-foreground">Enroll contacts into an automated email sequence</p>
              </Label>
            </div>
            <div className="flex items-center space-x-3 rounded-lg border border-border p-3 hover:bg-accent/50 cursor-pointer">
              <RadioGroupItem value="linkedin_connection" id="linkedin" />
              <Label htmlFor="linkedin" className="cursor-pointer flex-1">
                <span className="font-medium">LinkedIn Connection Request</span>
                <p className="text-xs text-muted-foreground">Send personalized connection requests via LinkedIn</p>
              </Label>
            </div>
          </RadioGroup>

          <div className="space-y-2">
            <Label htmlFor="message-template">Message template</Label>
            <Textarea
              id="message-template"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="resize-none text-sm"
              placeholder="Write your personalized message..."
            />
            <p className="text-xs text-muted-foreground">
              Use {"{{first_name}}"}, {"{{company}}"}, {"{{title}}"} as placeholders.
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isPending}>
            Cancel
          </Button>
          <Button
            variant="gold"
            onClick={() => onSend(method, message)}
            disabled={isPending || !message.trim()}
          >
            {isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            Send to {contactCount} contact{contactCount !== 1 ? "s" : ""}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
