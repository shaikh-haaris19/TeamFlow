"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

import { type DataTableFeatures } from "./DataTableFeatures"
import { type FetchTaskItemType } from "../types/fetchTasksApiResponseType"

import WorkSpaceMemberAvatar from "@/features/member/components/WorkSpaceMemberAvatar"

import TaskDate from "./TaskDate"
import TaskActions from "./TaskActions"

import { snakeCaseToTitleCase } from "@/lib/snakeCaseToTitleCase"

const columnHelper = createColumnHelper<DataTableFeatures, FetchTaskItemType>()

export const columns = columnHelper.columns([

    columnHelper.accessor("task.name", {
        header: "Task Name",
        cell: ({ row }) => {
            const name = row.original.task.name

            return <p className="line-clamp-1">{name}</p>
        }
    }),

    columnHelper.accessor("project.name", {
        header: "Project",
        cell: ({ row }) => {
            const name = row.original.project.name

            return <p className="line-clamp-1">{name}</p>
        }
    }),

    columnHelper.accessor("assignee", {
        header: "Assignee",
        cell: ({ row }) => {
            const assignee: FetchTaskItemType["assignee"] = row.original.assignee
            return (
                <div className="flex items-center gap-x-2 text-sm font-medium">
                    <WorkSpaceMemberAvatar
                        name={assignee.firstName[0]}
                        className="size-6 rounded-full"
                    />
                    <p className="line-clamp-1">{assignee.firstName} {assignee.lastName}</p>
                </div>
            )
        }
    }),

    columnHelper.accessor("task.dueDate", {
        header: ({ column }) => {
            return (
                <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Due Date
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            )
        },
        cell: ({ row }) => {
            const dueDate: FetchTaskItemType["task"]["dueDate"] = row.original.task.dueDate
            return <TaskDate dueDate={dueDate} />
        }
    }),

    columnHelper.accessor("task.status", {
        header: ({ column }) => {
            return (
                <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Status
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            )
        },
        cell: ({ row }) => {
            const status: FetchTaskItemType["task"]["status"] = row.original.task.status
            return <Badge variant={status}>{snakeCaseToTitleCase(status)}</Badge>
        }
    }),

    columnHelper.accessor("task.id", {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {

            const taskId: FetchTaskItemType["task"]["id"] = row.original.task.id
            const projectId: FetchTaskItemType["task"]["projectId"] = row.original.project.id
            const workspaceId: FetchTaskItemType["task"]["workspaceId"] = row.original.workspace.id

            return (
                <TaskActions id={taskId} projectId={projectId} workspaceId={workspaceId} />
            )
        }
    }),

])