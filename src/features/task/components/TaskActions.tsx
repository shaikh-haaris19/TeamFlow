"use client"

import { useState } from "react";
import { useTaskContext } from "../context/taskContext";
import { useRouter } from "next/navigation";

import { UseConfirm } from "@/hooks/use-confirm";

import { toast } from "@/components/ui/toast";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button";
import { ExternalLinkIcon, MoreVertical, PencilIcon, TrashIcon } from "lucide-react";

import axios from "axios";

interface TaskActionsProps {
    id: string;
    workspaceId: string;
    projectId: string;
}

const TaskActions = ({ id, workspaceId, projectId }: TaskActionsProps) => {

    const router = useRouter();

    const { onDeleteTask } = useTaskContext();

    const [loading, setLoading] = useState(false)
    
    const [confirm, ConfirmationDialog] = UseConfirm(
        "Delete Task",
        "Are you sure you want to delete this task? This action cannot be undone.",
        "destructive"
    )

    const handleDeleteTask = async () => {

        setLoading(true)

        const isConfirmed = await confirm();

        if (!isConfirmed) {
            setLoading(false);
            return;
        }


        try {

            const { data } = await axios.delete(`/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${id}`)

            if (data.success) {

                toast.add({
                    type: "Success",
                    description: data.message,
                })
                
                onDeleteTask(id)

            }

        } catch (error) {

            console.error("Error deleting task:", error);

            if (axios.isAxiosError(error)) {

                toast.add({
                    type: "Error",
                    description: error.response?.data?.error || "An error occurred while deleting the task.",
                });

            } else {

                toast.add({
                    type: "Error",
                    description: "An unexpected error occurred. Please try again.",
                });

            }

        } finally {
            setLoading(false)
        }

    }

    const onTaskDetails = () => {
        router.push(`/workspaces/${workspaceId}/projects/${projectId}/tasks/${id}`)
    }

    const onEditTask = () => {
        router.push(`/workspaces/${workspaceId}/projects/${projectId}?edit-task=${id}`)
    }

    return (
        <div className="flex justify-between pl-2">

            <ConfirmationDialog />

            <DropdownMenu modal={false}>

                <DropdownMenuTrigger
                    render={<Button disabled={loading} variant="ghost" className="size-8 p-0" />}
                >
                    <MoreVertical className="size-4" />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-48">

                    <DropdownMenuItem onClick={onTaskDetails} disabled={false} className="font-medium p-2.5">

                        <ExternalLinkIcon className="size-4 mr-2 stroke-2" />
                        Task Details

                    </DropdownMenuItem>

                    <DropdownMenuItem onClick={onEditTask} disabled={false} className="font-medium p-2.5">

                        <PencilIcon className="size-4 mr-2 stroke-2" />
                        Edit Task

                    </DropdownMenuItem>

                    <DropdownMenuItem onClick={handleDeleteTask} disabled={false} className="text-amber-700 focus:text-amber-700 font-medium p-2.5">

                        <TrashIcon className="size-4 mr-2 stroke-2" />
                        Delete Task

                    </DropdownMenuItem>

                </DropdownMenuContent>
            </DropdownMenu  >

        </div>
    )
}

export default TaskActions
