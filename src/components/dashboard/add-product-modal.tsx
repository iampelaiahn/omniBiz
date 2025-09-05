
'use client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import AddProductForm from "@/components/dashboard/add-product-form";
import { Package } from "lucide-react";

interface AddProductModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AddProductModal({ open, onOpenChange }: AddProductModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex justify-center items-center">
            <div className="bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
                <Package className="w-8 h-8" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl font-bold font-headline">Add New Product</DialogTitle>
          <DialogDescription className="text-center text-md">
            Fill in the details below to add a new product to your catalog.
          </DialogDescription>
        </DialogHeader>
        <div className="p-4 pb-0">
         <AddProductForm setOpen={onOpenChange} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
