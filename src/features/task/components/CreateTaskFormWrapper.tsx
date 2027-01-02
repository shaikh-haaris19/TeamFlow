"use client";

import { useEffect } from 'react';

import { useTaskContext } from '../context/taskContext'

import CreateTaskForm from './CreateTaskForm'

import { Card, CardContent } from '@/components/ui/card'
import { Loader } from 'lucide-react'

interface CreateTaskFormWrapperProps {
    onCancel: () => void
}

const CreateTaskFormWrapper = ({ onCancel }: CreateTaskFormWrapperProps) => {

    const {

        membersLoading,
        projectsLoading,
        memberOptions,
        projectOptions

    } = useTaskContext()

    if (membersLoading || projectsLoading) {
        return (
            <Card className="w-full h-178 border-none shadow-none">
                <CardContent className="flex items-center justify-center h-full">
                    <Loader className="size-5 animate-spin" />
                </CardContent>
            </Card>
        )
    }

    return (
        <CreateTaskForm
            memberOptions={memberOptions}
            projectOptions={projectOptions}
            onCancel={onCancel}
        />
    )

}



export default CreateTaskFormWrapper
