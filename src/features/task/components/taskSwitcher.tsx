"use client"

import { useCallback, useEffect } from "react";
import { useQueryState } from 'nuqs'
import useTaskFilters from "../hooks/use-task-filters";
import { useCreateTaskModal } from "../hooks/use-create-task-modal"

import { useTaskContext } from "../context/taskContext"


import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Loader, PlusIcon } from "lucide-react"
import { Separator } from "@/components/ui/separator"

import DataFilters from "./DataFilters"
import { DataTable } from "./DataTable"
import { columns } from "./Columns"
import DataKanban from "./DataKanban";
import DataCalendar from "./DataCalendar";

import useWorkSpaceId from "@/features/workspace/hooks/use-workspace-id";
import useProjectId from "@/features/project/hooks/use-project-id";

import { toast } from "@/components/ui/toast";

import { TaskStatus } from "../types/taskStatus";

import axios from "axios";

interface TaskSwitcherProps {
    hideProjectFilter?: boolean;
}

const TaskSwitcher = ({ hideProjectFilter }: TaskSwitcherProps) => {

    const { tasks: TasksDetails, loading, fetchTasks } = useTaskContext()

    const [{
        assigneeId,
        status,
        search,
        dueDate,
        projectId: ProjectIdFilter
    }] = useTaskFilters()

    const workspaceId = useWorkSpaceId();
    const projectId = useProjectId();

    // DATA FOR KANBAN VIEW
    const allTasks = TasksDetails.map((taskItem) => ({
        ...taskItem.task,
        assignee: taskItem.assignee.firstName + ' ' + taskItem.assignee.lastName,
        ProjectName: taskItem.project.name,
        ProjectImgUrl: taskItem.project.imageUrl ?? null,
    }))

    const { openModal } = useCreateTaskModal()

    const [view, setView] = useQueryState('Task-View', {
        defaultValue: 'table',
    })

    const onKanbanChange = useCallback(async (updates: { id: string; status: TaskStatus; position: number }[]) => {

        try {

            const { data } = await axios.post(`/api/workspaces/${workspaceId}/projects/${projectId}/tasks/bulk-updates`, {
                tasks: updates,
            })

            if (data.success) {

                toast.add({
                    type: 'success',
                    description: data.message,
                })

                fetchTasks() 

            }

        } catch (error) {

            console.error("Error updating tasks:", error)

            if (axios.isAxiosError(error)) {

                toast.add({
                    type: 'error',
                    description: error.response?.data?.error,
                })

            } else {

                toast.add({
                    type: 'error',
                    description: 'An unexpected error occurred while updating tasks.',
                })

            }

        } 

    }, [])

    useEffect(() => {
        fetchTasks()
    }, [assigneeId, status, search, dueDate, ProjectIdFilter])


    return (
        <Tabs value={view} onValueChange={(value) => setView(value)} className="flex-1 w-full border rounded-lg">

            <div className="flex flex-col h-full overflow-auto p-4">

                <div className="flex flex-col gap-y-2 lg:flex-row justify-between items-center">
                    <TabsList className="w-full lg:w-auto">

                        <TabsTrigger className="h-8 w-full lg:w-auto" value="table">
                            Table
                        </TabsTrigger>

                        <TabsTrigger className="h-8 w-full lg:w-auto" value="kanban">
                            Kanban
                        </TabsTrigger>

                        <TabsTrigger className="h-8 w-full lg:w-auto" value="calendar">
                            Calendar
                        </TabsTrigger>

                    </TabsList>

                    <Button onClick={openModal} className="w-full lg:w-auto" size="sm">
                        <PlusIcon className="size-4 mr-2" />
                        New
                    </Button>

                </div>

                <Separator className="my-4" />

                <DataFilters hideProjectFilter={hideProjectFilter} />

                <Separator className="my-4" />

                {
                    loading ? (
                        <div className="w-full border rounded-lg h-50 flex flex-col items-center justify-center">
                            <Loader className="animate-spin" />
                            <p className="text-sm text-neutral-500">Loading Tasks...</p>
                        </div>
                    ) : (
                        <>

                            <TabsContent value="table" className="mt-0">
                                <DataTable columns={columns} data={TasksDetails ?? []} />
                            </TabsContent>

                            <TabsContent value="kanban" className="mt-0">
                                <DataKanban data={allTasks ?? []} onChange={onKanbanChange} />
                            </TabsContent>

                            <TabsContent value="calendar" className="mt-0">
                                <DataCalendar data={allTasks ?? []} />
                            </TabsContent>

                        </>
                    )
                }

            </div>

        </Tabs>

    )
}

export default TaskSwitcher
