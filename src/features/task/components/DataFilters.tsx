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
import { ListCheckIcon, User, Folder } from "lucide-react";


interface DataFiltersProps {
    hideProjectFilter?: boolean
}

const DataFilters = ({ hideProjectFilter }: DataFiltersProps) => {

    const { membersLoading, projectsLoading, members, projects } = useTaskContext()

    const memberOptions = members?.map((member) => ({
        value: member.userId,
        label: member.firstName + " " + member.lastName,
    }))

    const projectOptions = projects?.map((project) => ({
        value: project.projectId,
        label: project.name,
    }))

    const [{
        assigneeId,
        status,
        search,
        dueDate,
        projectId
    }, setFilters] = useTaskFilters()

    const onFilterChange = (key: "assigneeId" | "status" | "search" | "dueDate" | "projectId", value: string) => {

        setFilters({
            [key]: value === "all" ? null : value
        })

    }

    if (membersLoading || projectsLoading) {
        return null;
    }

    return (
        <div className="flex flex-col lg:flex-row gap-2">

            {/* Status Filter */}
            <Select
                value={status ?? "all statuses"}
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
                value={assigneeId ?? "all assignees"}
                onValueChange={(value) => {
                    onFilterChange("assigneeId", value ?? "all");
                }}
            >
                <SelectTrigger className="w-full lg:w-auto h-8">

                    <div className="flex items-center pr-2">
                        <User className="size-4 mr-2" />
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

            {/* Project Filter */}
            {!hideProjectFilter && (

                <Select
                    value={projectId ?? "all projects"}
                    onValueChange={(value) => {
                        onFilterChange("projectId", value ?? "all");
                    }}
                >
                    <SelectTrigger className="w-full lg:w-auto h-8">

                        <div className="flex items-center pr-2">
                            <Folder className="size-4 mr-2" />
                            <SelectValue placeholder="All Projects">
                                {projectId && projectOptions.find((project) => project.value === projectId)?.label}
                            </SelectValue>
                        </div>

                    </SelectTrigger>

                    <SelectContent className="w-full lg:w-auto">

                        <SelectItem value="all">All Projects</SelectItem>

                        <SelectSeparator />

                        {
                            projectOptions.map((project) => (
                                <SelectItem key={project.value} value={project.value}>
                                    {project.label}
                                </SelectItem>
                            ))
                        }

                    </SelectContent>

                </Select>

            )}

            {/* Due Date Filter */}
            <DatePicker
                placeholder="All Due Dates"
                className="h-12"
                selectedDate={dueDate ? new Date(dueDate) : undefined}
                onDateChange={(date) => {
                    onFilterChange("dueDate", date ? format(date, "yyyy-MM-dd") : "all");
                }}
            />


        </div >
    )

}

export default DataFilters
