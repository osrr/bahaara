import type { Ship } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";

interface ShipDetailsModalProps {
  ship: Ship;
}

const ShipDetailsModal = ({ ship }: ShipDetailsModalProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={"outline"} size={"xs"} className="shadow-none">
          Show Details
        </Button>
      </DialogTrigger>
      <DialogContent className="min-w-4xl">
        <DialogHeader>
          <DialogTitle>{ship.name}</DialogTitle>
          <DialogDescription>{ship.name} details</DialogDescription>
        </DialogHeader>
        {/* TODO: add ship details */}
      </DialogContent>
    </Dialog>
  );
};

export default ShipDetailsModal;
