"use client"

import { useState } from "react";
import { useTaskContext } from "../context/taskContext";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/components/ui/toast";

import { PencilIcon, XIcon } from "lucide-react";

import { Task } from "../types/task";

import axios from "axios";


interface TaskDescriptionProps {
    taskDetails: Task;
}

const TaskDescription = ({ taskDetails }: TaskDescriptionProps) => {

    const { fetchTaskDetails } = useTaskContext()

    const [isEditing, setIsEditing] = useState(false);
    const [description, setDescription] = useState(taskDetails.description || "");
    const [isDescriptionUpdating, setIsDescriptionUpdating] = useState(false);

    const handleUpdateDescription = async () => {

        setIsDescriptionUpdating(true);

        try {

            const { data } = await axios.patch(`/api/workspaces/${taskDetails.workspaceId}/projects/${taskDetails.projectId}/tasks?taskId=${taskDetails.id}`, {
                description
            });

            if (data.success) {

                toast.add({
                    type: "success",
                    description: "Task description updated successfully.",
                });

                fetchTaskDetails(taskDetails.workspaceId, taskDetails.projectId, taskDetails.id)

            }

        } catch (error) {

            console.error("Error updating task description:", error);

            toast.add({
                type: "error",
                description: "An error occurred while updating the task description.",
            });

        } finally {
            setIsDescriptionUpdating(false);
        }

    }

    return (
        <div className="p-4 border rounded-lg">

            <div className="flex items-center justify-between">

                <p className="text-lg font-semibold">Description</p>
                <Button onClick={() => setIsEditing(!isEditing)} variant="outline" size="sm">
                    {
                        isEditing ? (
                            <XIcon className="size-4 mr-2" />

                        ) : (
                            <PencilIcon className="size-4 mr-2" />
                        )
                    }
                    {
                        isEditing ? "Cancel" : "Edit"
                    }
                </Button>

            </div>

            <Separator className="my-6" />

            {
                isEditing ? (

                    <div className="flex flex-col gap-y-3">

                        <Textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Enter task description..."
                            rows={3}
                            disabled={isDescriptionUpdating}
                        />

                        <Button
                            onClick={handleUpdateDescription}
                            disabled={isDescriptionUpdating}
                            className="w-fit ml-auto"
                        >
                            {
                                isDescriptionUpdating ? "Saving..." : "Save Changes"
                            }
                        </Button>

                    </div>

                ) : (

                    <div className="flex flex-col gap-y-4">

                        <p className="text-sm text-muted-foreground">
                            {taskDetails.description || "No description provided."}
                        </p>

                    </div >

                )
            }

        </div >
    )
}

export default TaskDescription
