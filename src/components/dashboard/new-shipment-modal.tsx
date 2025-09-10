
'use client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import NewShipmentForm from "@/components/dashboard/new-shipment-form";
import { PlusCircle } from "lucide-react";

interface NewShipmentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function NewShipmentModal({ open, onOpenChange }: NewShipmentModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex justify-center items-center">
            <div className="bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
                <PlusCircle className="w-8 h-8" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl font-bold font-headline">Create New Shipment</DialogTitle>
          <DialogDescription className="text-center text-md">
            Fill in the details below to schedule a new shipment.
          </DialogDescription>
        </DialogHeader>
        <div className="p-4 pb-0">
         <NewShipmentForm setOpen={onOpenChange} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
