"use client"

import { useEffect } from "react";
import { useQueryState } from 'nuqs'
import { useTaskContext } from "../context/taskContext"

import DataFilters from "./DataFilters"
import { useCreateTaskModal } from "../hooks/use-create-task-modal"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Loader, PlusIcon } from "lucide-react"
import { Separator } from "@/components/ui/separator"

import { DataTable } from "./DataTable"
import { columns } from "./Columns"

const TaskSwitcher = () => {

    const { tasks, loading, fetchTasks } = useTaskContext()

    const { openModal } = useCreateTaskModal()

    const [view, setView] = useQueryState('Task-View', {
        defaultValue: 'table',
    })

    useEffect(() => {
        fetchTasks()
    }, [])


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
                                <DataTable columns={columns} data={tasks} />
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
