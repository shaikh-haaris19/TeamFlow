
import { differenceInDays, format } from "date-fns"
import { cn } from "@/lib/utils"

interface TaskDateProps {
  dueDate: string;
  className?: string;
}

const TaskDate = ({ dueDate, className }: TaskDateProps) => {

    const today = new Date()
    const endDate = new Date(dueDate)
    const daysDifference = differenceInDays(endDate, today)

    let textColor = "text-muted-foreground";

    if(daysDifference <= 3) {
        textColor = "text-red-500";
    } else if(daysDifference <= 7) {
        textColor = "text-orange-500";
    } else if(daysDifference <= 14) {
        textColor = "text-yellow-500";
    }

  return (
    <div className={textColor}>

        <span className={cn("truncate", className)}>
            {format(dueDate, "PPP")}
        </span>
      
    </div>
  )
}

export default TaskDate
