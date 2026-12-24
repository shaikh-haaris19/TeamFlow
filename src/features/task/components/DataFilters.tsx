"use client"

import { useEffect, useState } from "react"

import UseWorkSpaceId from "@/features/workspace/hooks/use-workspace-id";
import { TaskStatus } from "../types/taskStatus";

import { format } from "date-fns";

import axios from "axios";

import { toast } from "@/components/ui/toast";
import DatePicker from "@/components/shared/DatePicker";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { ListCheckIcon } from "lucide-react";
import useTaskFilters from "../hooks/use-task-filters";

interface DataFiltersProps {
    hideProjectFilter?: boolean
}

interface projects {
    projectId: string
    name: string
    imageUrl: string
}

interface members {
    workspaceMemberId: string
    userId: string
    role: string
    firstName: string
    lastName: string
    email: string
}

const DataFilters = ({ hideProjectFilter }: DataFiltersProps) => {

    const workspaceId = UseWorkSpaceId();

    const [loading, setLoading] = useState(false)
    const [projects, setProjects] = useState<projects[]>([])
    const [members, setMembers] = useState<members[]>([])

    const getAllProjects = async () => {

        setLoading(true)

        try {

            const { data: AllProjects } = await axios.get(`/api/workspaces/${workspaceId}/projects`);
            setProjects(AllProjects.projects);

        } catch (error) {

            console.error("Error fetching project details:", error);
            toast.add({
                type: "Error",
                description: "Failed to fetch project details. Please try again.",
            });

        } finally {
            setLoading(false);
        }

    }

    const getAllMembers = async () => {

        setLoading(true)

        try {

            const { data: AllMembers } = await axios.get(`/api/workspaces/${workspaceId}/members`);
            setMembers(AllMembers.workspaceMembers);

        } catch (error) {

            console.error("Error fetching member details:", error);
            toast.add({
                type: "Error",
                description: "Failed to fetch member details. Please try again.",
            });

        } finally {
            setLoading(false);
        }

    }



    useEffect(() => {

        const fetchData = async () => {

            try {

                await Promise.all([
                    getAllProjects(),
                    getAllMembers()
                ]);

            } catch (error) {

                console.error(error);
                toast.add({
                    type: "error",
                    description: "An error occurred while fetching projects & members Data.",
                })

            }

        };

        fetchData();

    }, [workspaceId])

    const projectOptions = projects?.map((project) => ({
        value: project.projectId,
        label: project.name,
    }))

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

    if (loading) {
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
