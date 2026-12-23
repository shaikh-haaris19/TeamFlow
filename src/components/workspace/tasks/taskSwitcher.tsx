"use client"

import { useCreateTaskModal } from "@/app/(dashboard)/workspaces/[workspaceId]/projects/[projectId]/(tasks)/hooks/use-create-task-modal"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { PlusIcon } from "lucide-react"
import { Separator } from "@/components/ui/separator"

const TaskSwitcher = () => {

    const { openModal } = useCreateTaskModal()

    return (
        <Tabs className="flex-1 w-full border rounded-lg">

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

                Data Filtering

                <Separator className="my-4" />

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

            </div>

        </Tabs>

    )
}

export default TaskSwitcher
