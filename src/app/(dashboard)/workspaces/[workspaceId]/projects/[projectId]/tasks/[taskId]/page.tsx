'use client'

import { useEffect, useState } from "react"
import { useTaskContext } from "@/features/task/context/taskContext"

import useWorkSpaceId from "@/features/workspace/hooks/use-workspace-id"
import useProjectId from "@/features/project/hooks/use-project-id"
import useTaskId from "@/features/task/hooks/use-task-id"

import TaskBreadCrumbs from "@/features/task/components/TaskBreadCrumbs"
import TaskOverView from "@/features/task/components/TaskOverView"
import TaskDescription from "@/features/task/components/TaskDescription"

import { Separator } from "@/components/ui/separator"
import PageError from "@/components/PageError"
import { Skeleton } from "@/components/ui/skeleton"

const TaskDetailsPage = () => {

    const [taskLoading, setTaskLoading] = useState(true);

    const workspaceId = useWorkSpaceId()
    const projectId = useProjectId()
    const taskId = useTaskId()

    const { fetchTaskDetails, taskDetails } = useTaskContext()

    useEffect(() => {

        const fetchDetails = async () => {

            setTaskLoading(true);

            await fetchTaskDetails(workspaceId, projectId, taskId)

            setTaskLoading(false);

        }

        fetchDetails()

    }, [])

    if (taskLoading) {
        return (

            // LOADING SKELETON //
            <div className="flex flex-col">

                {/* BREADCRUMBS */}
                <div className="flex items-center gap-x-2">

                    <Skeleton className="size-8 rounded-md" />

                    <Skeleton className="size-8 rounded-full" />

                    <Skeleton className="h-5 w-28" />

                    <Skeleton className="size-4" />

                    <Skeleton className="h-5 w-40" />

                    <Skeleton className="ml-auto h-9 w-28 rounded-md" />

                </div>

                <Separator className="my-6" />

                {/* CONTENT */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                    {/* OVERVIEW */}
                    <div className="flex flex-col gap-y-4">

                        <div className="bg-muted rounded-lg p-4">

                            <div className="flex items-center justify-between">
                                <Skeleton className="h-6 w-24" />
                                <Skeleton className="h-9 w-16 rounded-md" />
                            </div>

                            <Separator className="my-4" />

                            <div className="flex flex-col gap-y-6">

                                {["Assignee", "Due Date", "Status"].map((item) => (
                                    <div key={item} className="flex flex-col gap-y-2">

                                        <Skeleton className="h-4 w-20" />

                                        <Skeleton className="h-8 w-32 rounded-md" />

                                    </div>
                                ))}

                            </div>

                        </div>

                    </div>

                    {/* DESCRIPTION */}
                    <div className="p-4 border rounded-lg">

                        <div className="flex items-center justify-between">

                            <Skeleton className="h-6 w-28" />

                            <Skeleton className="h-9 w-16 rounded-md" />

                        </div>

                        <Separator className="my-6" />

                        <div className="flex flex-col gap-y-3">

                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-[90%]" />
                            <Skeleton className="h-4 w-[70%]" />

                        </div>

                    </div>

                </div>

            </div>
        )
    }

    if (!taskDetails) {
        return (
            <PageError message="Task not found." />
        )
    }

    return (

        <div className="flex flex-col">

            <TaskBreadCrumbs taskDetails={taskDetails} />

            <Separator className="my-6" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                <TaskOverView taskDetails={taskDetails} />
                <TaskDescription taskDetails={taskDetails} />

            </div>

        </div>

    )
}

export default TaskDetailsPage
