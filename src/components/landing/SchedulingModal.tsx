import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface SchedulingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SchedulingModal = ({ open, onOpenChange }: SchedulingModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden">
        <VisuallyHidden>
          <DialogTitle>Book an Intro</DialogTitle>
        </VisuallyHidden>
        <div className="w-full h-[600px]">
          <iframe
            src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ1amSf6rjFwgOdQZ3DEK_XJGtOvf0qKYH89kP8KLU-bMzKm3HEm370i-QymZGsQoIdKh-DPhZ-S?gv=true"
            className="w-full h-full border-0"
            title="Book an appointment with Growth Bio"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SchedulingModal;
