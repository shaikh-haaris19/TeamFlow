"use client"

import { useEffect, useState } from "react"
import { useQueryState } from 'nuqs'

import DataFilters from "./DataFilters"

import UseWorkSpaceId from "@/features/workspace/hooks/use-workspace-id"
import UseProjectId from "@/features/project/hooks/use-project-id"
import { useCreateTaskModal } from "../hooks/use-create-task-modal"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Loader, PlusIcon } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/components/ui/toast"

import axios from "axios"
import useTaskFilters from "../hooks/use-task-filters"

interface Task {
    task: {
        id: string,
        workspaceId: string,
        projectId: string,
        assignedId: string,
        name: string,
        description: string,
        dueDate: string,
        status: string,
        position: number,
    },

    project: {
        id: string,
        name: string,
    },

    assignee: {
        id: string,
        firstName: string,
        lastName: string,
        email: string,
    },
}

const TaskSwitcher = () => {

    const workspaceId = UseWorkSpaceId()
    const projectId = UseProjectId()

    const { openModal } = useCreateTaskModal()

    const [tasks, setTasks] = useState<Task[]>([])
    const [loading, setLoading] = useState(false)

    const [view, setView] = useQueryState('Task-View', {
        defaultValue: 'table',
    })

    const [{
        assigneeId,
        status,
        search,
        dueDate
    }] = useTaskFilters()

    // FETCH ALL TASKS
    const fetchTasks = async () => {

        setLoading(true)

        try {

            const { data } = await axios.get(`/api/workspaces/${workspaceId}/projects/${projectId}/tasks`, {
                params: {
                    assigneeId: assigneeId ?? undefined,
                    status: status ?? undefined,
                    search: search ?? undefined,
                    dueDate: dueDate ?? undefined
                }
            })
            setTasks(data.tasks)
            console.log("Fetched tasks:", data.tasks)

        } catch (error) {
            console.error("Error fetching tasks:", error);

            if(axios.isAxiosError(error)){

                toast.add({
                    type: "Error",
                    description: error.response?.data?.message ,
                });

            } else {

                toast.add({
                    type: "Error",
                    description: "An unexpected error occurred. Please try again.",
                });

            }

        } finally {
            setLoading(false);
        }

    }

    useEffect(() => {

        fetchTasks()

    }, [workspaceId, projectId, assigneeId, status, search, dueDate])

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

                <DataFilters />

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
                                Data Table
                            </TabsContent>

                            <TabsContent value="kanban" className="mt-0">
                                Kanban Board
                            </TabsContent>

                            <TabsContent value="calendar" className="mt-0">
                                Calendar
                            </TabsContent>

                        </>
                    )
                }

            </div>

        </Tabs>

    )
}

export default TaskSwitcher
