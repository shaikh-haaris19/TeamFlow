"use client"

import { format } from "date-fns"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Calendar as CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface DatePickerProps {
  selectedDate: Date | undefined;
  onDateChange: (date: Date) => void;
  placeholder?: string;
  className?: string;
}

const DatePicker = ({

  selectedDate,
  onDateChange,
  placeholder = "Select a date",
  className
  
}: DatePickerProps) => {

  return (
    <Popover>

      <PopoverTrigger render={

        <Button variant="outline" size="lg" className={cn("w-full lg:w-auto justify-start text-left font-normal px-3", selectedDate ? className : "text-muted-foreground")}>

          <CalendarIcon className="mr-2 w-4 h-4" />
          {selectedDate ? format(selectedDate, "PPP") : <span>{placeholder}</span>}

        </Button>

      } />

      <PopoverContent className="w-auto p-0">

        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={(date) => onDateChange(date as Date)}
        />

      </PopoverContent>

    </Popover>
  )
}

export default DatePicker
