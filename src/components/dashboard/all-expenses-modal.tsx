
'use client';
import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { type Activity } from "@/app/dashboard/freight-logistics/page";
import { Banknote, Calendar as CalendarIcon } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Calendar } from "../ui/calendar";
import { type DateRange } from "react-day-picker";

interface AllExpensesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activities: Activity[];
}

export default function AllExpensesModal({ open, onOpenChange, activities }: AllExpensesModalProps) {
  
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>(undefined);

  const getAmountFromDescription = (description: string) => {
    const match = description.match(/\$([\d,]+\.\d+)/);
    return match ? match[0] : '-';
  }

  const getDescriptionWithoutAmount = (description: string) => {
    return description.split(':')[0];
  }

  const allExpenseActivities = activities.filter(act => act.description.includes('$'));

  const filteredExpenses = allExpenseActivities.filter(activity => {
    if (!dateRange || (!dateRange.from && !dateRange.to)) {
      return true;
    }
    const activityDate = new Date(activity.date);
    if (dateRange.from && dateRange.to) {
      return activityDate >= dateRange.from && activityDate <= dateRange.to;
    }
    if (dateRange.from) {
      return activityDate >= dateRange.from;
    }
    if (dateRange.to) {
      return activityDate <= dateRange.to;
    }
    return true;
  });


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

        <div className="flex items-center justify-end">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="date"
                  variant={"outline"}
                  className={cn(
                    "w-[300px] justify-start text-left font-normal",
                    !dateRange && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dateRange?.from ? (
                    dateRange.to ? (
                      <>
                        {format(dateRange.from, "LLL dd, y")} -{" "}
                        {format(dateRange.to, "LLL dd, y")}
                      </>
                    ) : (
                      format(dateRange.from, "LLL dd, y")
                    )
                  ) : (
                    <span>Pick a date range</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={dateRange?.from}
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          </div>

        <div className="max-h-[50vh] overflow-y-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                </TableHeader>
                 <TableBody>
                    {filteredExpenses.length > 0 ? (
                        filteredExpenses.map((activity, index) => (
                            <TableRow key={index}>
                                <TableCell className="font-medium text-muted-foreground">{activity.date}</TableCell>
                                <TableCell>{getDescriptionWithoutAmount(activity.description)}</TableCell>
                                <TableCell className="text-right font-semibold">{getAmountFromDescription(activity.description)}</TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={3} className="text-center h-24">
                                No expenses found for the selected period.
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
