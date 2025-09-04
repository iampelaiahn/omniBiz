'use client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import SignUpForm from "@/components/auth/sign-up-form";
import { Library } from "lucide-react";

interface SignUpModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SignUpModal({ open, onOpenChange }: SignUpModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex justify-center items-center">
            <div className="bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
                <Library className="w-8 h-8" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl font-bold font-headline">Create your account</DialogTitle>
          <DialogDescription className="text-center text-md">
            Welcome to OmniBiz. Let's get you started.
          </DialogDescription>
        </DialogHeader>
        <div className="p-4 pb-0">
         <SignUpForm />
        </div>
      </DialogContent>
    </Dialog>
  )
}
