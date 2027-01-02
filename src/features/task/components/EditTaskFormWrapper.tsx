"use client"

import { useEffect } from 'react'
import { useTaskContext } from '../context/taskContext'

import useWorkSpaceId from '@/features/workspace/hooks/use-workspace-id'
import useProjectId from '@/features/project/hooks/use-project-id'

import EditTaskForm from './EditTaskForm'

import { Card, CardContent } from '@/components/ui/card'
import { Loader } from 'lucide-react'

interface CreateTaskFormWrapperProps {
    onCancel: () => void
    taskId: string
}

const CreateTaskFormWrapper = ({ onCancel, taskId }: CreateTaskFormWrapperProps) => {

    const workspaceId = useWorkSpaceId()
    const projectId = useProjectId()

    const { fetchMembers, memberOptions, fetchTaskDetails, taskLoading, taskDetails } = useTaskContext()

    useEffect(() => {

        const fetchData = async () => {
            await Promise.all([fetchMembers(), fetchTaskDetails(workspaceId, projectId, taskId)]);
        }

        fetchData();

    }, [])

    if (taskLoading) {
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
                    dueDate: taskDetails.dueDate
                }}

                memberOptions={memberOptions}

            />

        )

    )
}



export default CreateTaskFormWrapper
