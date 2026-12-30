
import { useState } from "react";

import {
    format,
    parse,
    getDay,
    startOfWeek,
} from "date-fns"
import { enUS } from 'date-fns/locale'

import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "./DataCalendar.css";

import EventCard from "./DataCalendarEventCard";
import CustomToolBar from "./DataCalendarToolBar";

import { type Task } from '../types/task';

const locales = {
    'en-US': enUS,
}

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales,
})

interface DataCalendarProps {
    data: Task[];
}

const DataCalendar = ({ data }: DataCalendarProps) => {

    const [value, setValue] = useState(
        data.length > 0 ? new Date(data[0].dueDate) : new Date()
    );

    const events = data.map((task) => ({
        title: task.name,
        start: new Date(task.dueDate),
        end: new Date(task.dueDate),
        assignee: task.assignee!,
        status: task.status,
        id: task.id,
    }));


    const handleNavigate = (newDate: Date) => {
        setValue(newDate);
    };

    return (

        <Calendar
            localizer={localizer}
            date={value}
            events={events}
            
            views={["month"]}
            defaultView="month"

            toolbar
            showAllEvents

            onNavigate={handleNavigate}

            formats={{
                weekdayFormat: (date, culture, localizer) =>
                    localizer!.format(date, "EEEE", culture),
            }}

            components={{

                event: ({ event }) => (

                    <EventCard
                        id={event.id}
                        title={event.title}
                        assignee={event.assignee}
                        status={event.status}
                    />

                ),

                toolbar: () => (
                    <CustomToolBar date={value} onNavigate={handleNavigate} />
                ),

            }}

        />

    )

}

export default DataCalendar
