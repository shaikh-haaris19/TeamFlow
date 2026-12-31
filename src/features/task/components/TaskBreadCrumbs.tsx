"use client"

import Link from "next/link";
import { useState } from "react";
import { UseConfirm } from "@/hooks/use-confirm";
import { useRouter } from "next/navigation";

import ProjectAvatar from "@/features/project/components/ProjectAvatar";

import { Button } from "@/components/ui/button";
import { ChevronRight, TrashIcon } from "lucide-react";
import { toast } from "@/components/ui/toast";

import { Task } from "../types/task";

import axios from "axios";

interface TaskBreadCrumbsProps {
    taskDetails: Task;
}

const TaskBreadCrumbs = ({ taskDetails }: TaskBreadCrumbsProps) => {

    const router = useRouter();

    const [confirmDelete, ConfirmationDialog] = UseConfirm(
        "Delete Task",
        "Are you sure you want to delete this task? This action cannot be undone.",
        "destructive"
    );
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDeleteTask = async () => {

        setIsDeleting(true);

        const isConfirmed = await confirmDelete();

        if (!isConfirmed) {
            setIsDeleting(false);
            return;
        }

        try {

            const { data } = await axios.delete(`/api/workspaces/${taskDetails.workspaceId}/projects/${taskDetails.projectId}/tasks/${taskDetails.id}`);

            if (data.success) {

                toast.add({
                    type: "Success",
                    description: data.message,
                });

                router.push(`/workspaces/${taskDetails.workspaceId}/projects/${taskDetails.projectId}`);

            }

        } catch (error) {

            console.error("Error deleting task:", error);

            if (axios.isAxiosError(error)) {

                toast.add({
                    type: "Error",
                    description: error.response?.data?.message || "An error occurred while deleting the task.",
                });

            } else {

                toast.add({
                    type: "Error",
                    description: "An unexpected error occurred. Please try again.",
                });

            }

        } finally {
            setIsDeleting(false);
        }

    }

    return (
        <div className="flex items-center gap-x-2">

            <ConfirmationDialog />

            <ProjectAvatar
                name={taskDetails.ProjectName!}
                imageUrl={taskDetails.ProjectImgUrl}
                className="size-6 lg:size-8"
            />

            <Link href={`/workspaces/${taskDetails.workspaceId}/projects/${taskDetails.projectId}`}>
                <p className="text-sm lg:text-lg font-semibold text-muted-foreground hover:opacity-75 transition">
                    {taskDetails.ProjectName}
                </p>
            </Link>

            <ChevronRight className="size-4 lg:size-5 text-muted-foreground" />

            <p className="text-sm lg:text-lg font-semibold">
                {taskDetails.name}
            </p>

            <Button
                className="ml-auto"
                variant={"destructive"}
                size={"sm"}
                onClick={handleDeleteTask}
                disabled={isDeleting}
            >

                <TrashIcon className="size-4 lg:mr-2" />
                <span className="hidden lg:block">Delete Task</span>

            </Button>

        </div>
    )

}

export default TaskBreadCrumbs
