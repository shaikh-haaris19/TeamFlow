import { format, addMonths, subMonths } from 'date-fns';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { Button } from '@/components/ui/button';

interface CustomToolBarProps {
    date: Date;
    onNavigate: (newDate: Date) => void;
}

const CustomToolBar = ({ date, onNavigate }: CustomToolBarProps) => {
    return (
        <div className="flex mb-4 gap-x-2 items-center w-full lg:w-auto justify-center lg:justify-start">

            <Button
                onClick={() => onNavigate(subMonths(date, 1))}
                variant="outline"
                size="icon"
                className="flex items-center"
            >
                <ChevronLeftIcon className="size-4" />
            </Button>

            <div className="flex items-center border border-input rounded-md px-3 py-2 h-8 justify-center w-full lg:w-auto">
                <CalendarIcon className="size-4 mr-2" />
                <p className="text-sm">{format(date, "MMMM yyyy")}</p>
            </div>

            <Button
                onClick={() => onNavigate(addMonths(date, 1))}
                variant="outline"
                size="icon"
                className="flex items-center"
            >
                <ChevronRightIcon className="size-4" />
            </Button>

        </div>
    );
};

export default CustomToolBar;
