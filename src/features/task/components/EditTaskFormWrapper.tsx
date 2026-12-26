"use client"

import { useEffect, useState } from 'react'
import { useTaskContext } from '../context/taskContext'

import UseWorkSpaceId from '@/features/workspace/hooks/use-workspace-id'
import UseProjectId from '@/features/project/hooks/use-project-id'

import EditTaskForm from './EditTaskForm'
import { type Task } from '../types/task'

import { Card, CardContent } from '@/components/ui/card'
import { Loader } from 'lucide-react'
import { toast } from '@/components/ui/toast'

import axios from 'axios'

interface CreateTaskFormWrapperProps {
    onCancel: () => void
    taskId: string
}

const CreateTaskFormWrapper = ({ onCancel, taskId }: CreateTaskFormWrapperProps) => {

    const workspaceId = UseWorkSpaceId()
    const projectId = UseProjectId()

    const { memberOptions } = useTaskContext()

    const [taskDetails, setTaskDetails] = useState<Task | null>(null);
    const [loading, setLoading] = useState(false)

    const fetchTaskDetails = async (taskId: string) => {

        setLoading(true)

        try {

            const { data } = await axios.get(`/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}`);

            if (data.success) {
                setTaskDetails(data.taskDetails);
            }

        } catch (error) {

            console.error("Error fetching task details:", error);
            toast.add({
                type: "error",
                description: "An error occurred while fetching task details.",
            });

        } finally {
            setLoading(false);
        }

    }

    useEffect(() => {

        if (taskId) {
            fetchTaskDetails(taskId);
        }

    }, [taskId]);

    if (loading) {
        return (
            <Card className="w-full h-178 border-none shadow-none">
                <CardContent className="flex items-center justify-center h-full">
                    <Loader className="size-5 animate-spin" />
                </CardContent>
            </Card>
        )
    }

    return (

        taskDetails && (

            <EditTaskForm
                onCancel={onCancel}
                initialValues={{
                    taskId: taskId,
                    name: taskDetails.name,
                    description: taskDetails.description,
                    workspaceId: taskDetails.workspaceId,
                    projectId: taskDetails.projectId,
                    status: taskDetails.status,
                    assignedId: taskDetails.assignedId,
                    dueDate: taskDetails.dueDate as Date,
                }}
                memberOptions={memberOptions}
            />
            
        )

    )
}



export default CreateTaskFormWrapper
