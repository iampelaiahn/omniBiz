
'use client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { type LucideIcon } from "lucide-react";

interface FeatureModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  feature: {
      title: string;
      description: string;
      longDescription?: string;
      icon: LucideIcon;
  } | null;
}

export default function FeatureModal({ open, onOpenChange, feature }: FeatureModalProps) {
  if (!feature) return null;

  const FeatureIcon = feature.icon;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex justify-center items-center">
            <div className="bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
                <FeatureIcon className="w-8 h-8" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl font-bold font-headline">{feature.title}</DialogTitle>
          <DialogDescription className="text-center text-md pt-2">
            {feature.longDescription || feature.description}
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}
