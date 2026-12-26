"use client"

import { useTaskContext } from "../context/taskContext";
import useTaskFilters from "../hooks/use-task-filters";
import { TaskStatus } from "../types/taskStatus";

import { format } from "date-fns";

import DatePicker from "@/components/shared/DatePicker";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { ListCheckIcon } from "lucide-react";


interface DataFiltersProps {
    hideProjectFilter?: boolean
}

const DataFilters = ({ hideProjectFilter }: DataFiltersProps) => {

   const { membersLoading, members } = useTaskContext()

    const memberOptions = members?.map((member) => ({
        value: member.userId,
        label: member.firstName + " " + member.lastName,
    }))

    const [{
        assigneeId,
        status,
        search,
        dueDate
    }, setFilters] = useTaskFilters()

    const onFilterChange = (key: "assigneeId" | "status" | "search" | "dueDate", value: string) => {

        setFilters({
            [key]: value === "all" ? null : value
        })

    }

    if (membersLoading) {
        return null;
    }

    return (
        <div className="flex flex-col lg:flex-row gap-2">

            {/* Status Filter */}
            <Select
                value={status ?? "all"}
                onValueChange={(value) => {
                    onFilterChange("status", value ?? "all");
                }}
            >
                <SelectTrigger className="w-full lg:w-auto h-8">

                    <div className="flex items-center pr-2">
                        <ListCheckIcon className="size-4 mr-2" />
                        <SelectValue placeholder="All Statuses" />
                    </div>

                </SelectTrigger>

                <SelectContent>

                    <SelectItem value="all">All Statuses</SelectItem>

                    <SelectSeparator />

                    <SelectItem value={TaskStatus.BACKLOG}>BackLog</SelectItem>
                    <SelectItem value={TaskStatus.TODO}>ToDo</SelectItem>
                    <SelectItem value={TaskStatus.IN_PROGRESS}>In Progress</SelectItem>
                    <SelectItem value={TaskStatus.IN_REVIEW}>In Review</SelectItem>
                    <SelectItem value={TaskStatus.DONE}>Done</SelectItem>

                </SelectContent>

            </Select>

            {/* Assignee Filter */}
            <Select
                value={assigneeId ?? "all"}
                onValueChange={(value) => {
                    onFilterChange("assigneeId", value ?? "all");
                }}
            >
                <SelectTrigger className="w-full lg:w-auto h-8">

                    <div className="flex items-center pr-2">
                        <ListCheckIcon className="size-4 mr-2" />
                        <SelectValue placeholder="All Assignees">
                            {assigneeId && memberOptions.find((member) => member.value === assigneeId)?.label}
                        </SelectValue>
                    </div>

                </SelectTrigger>

                <SelectContent>

                    <SelectItem value="all">All Assignees</SelectItem>

                    <SelectSeparator />

                    {
                        memberOptions.map((member) => (
                            <SelectItem key={member.value} value={member.value}>
                                {member.label}
                            </SelectItem>
                        ))
                    }

                </SelectContent>

            </Select>

            {/* Due Date Filter */}
            <DatePicker
                placeholder="All Due Dates"
                className="h-12"
                selectedDate={dueDate ? new Date(dueDate) : undefined}
                onDateChange={(date) => {
                    onFilterChange("dueDate", date ? format(date, "yyyy-MM-dd") : "all");
                }}
            />


        </div>
    )

}

export default DataFilters
