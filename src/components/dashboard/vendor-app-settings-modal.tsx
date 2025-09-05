
'use client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import VendorAppSettingsForm from "@/components/dashboard/vendor-app-settings-form";
import { Settings } from "lucide-react";

interface VendorAppSettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function VendorAppSettingsModal({ open, onOpenChange }: VendorAppSettingsModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex justify-center items-center">
            <div className="bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
                <Settings className="w-8 h-8" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl font-bold font-headline">Vendor App Settings</DialogTitle>
          <DialogDescription className="text-center text-md">
            Manage settings for all your connected cashier-facing devices.
          </DialogDescription>
        </DialogHeader>
        <div className="p-4 pb-0">
         <VendorAppSettingsForm setOpen={onOpenChange} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
