
'use client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { type Activity } from "@/app/dashboard/freight-logistics/page";
import { Banknote } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";

interface AllExpensesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activities: Activity[];
}

export default function AllExpensesModal({ open, onOpenChange, activities }: AllExpensesModalProps) {
  
  const expenseActivities = activities.filter(act => act.description.includes('$'));

  const getAmountFromDescription = (description: string) => {
    const match = description.match(/\$([\d,]+\.\d+)/);
    return match ? match[0] : '-';
  }

  const getDescriptionWithoutAmount = (description: string) => {
    return description.split(':')[0];
  }


  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <div className="flex justify-center items-center">
            <div className="bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
                <Banknote className="w-8 h-8" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl font-bold font-headline">All Vehicle Expenses</DialogTitle>
          <DialogDescription className="text-center text-md pt-2">
            A complete log of all recorded expenses for the selected vehicle.
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[60vh] overflow-y-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                </TableHeader>
                 <TableBody>
                    {expenseActivities.length > 0 ? (
                        expenseActivities.map((activity, index) => (
                            <TableRow key={index}>
                                <TableCell className="font-medium text-muted-foreground">{activity.date}</TableCell>
                                <TableCell>{getDescriptionWithoutAmount(activity.description)}</TableCell>
                                <TableCell className="text-right font-semibold">{getAmountFromDescription(activity.description)}</TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={3} className="text-center h-24">
                                No expenses logged for this vehicle.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
      </DialogContent>
    </Dialog>
  )
}
