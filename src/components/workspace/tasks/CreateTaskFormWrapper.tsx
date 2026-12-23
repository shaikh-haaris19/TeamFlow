import { useEffect, useState } from 'react'

import UseWorkSpaceId from '@/app/(dashboard)/workspaces/hooks/use-workspace-id'

import { toast } from '@/components/ui/toast'
import { Card, CardContent } from '@/components/ui/card'
import { Loader } from 'lucide-react'

import axios from 'axios'
import CreateTaskForm from './CreateTaskForm'

interface CreateTaskFormWrapperProps {
    onCancel: () => void
}

interface projects {
    projectId: string
    name: string
    imageUrl: string
}

interface members {
    workspaceMemberId: string
    userId: string
    role: string
    firstName: string
    lastName: string
    email: string
}

const CreateTaskFormWrapper = ({ onCancel }: CreateTaskFormWrapperProps) => {

    const workspaceId = UseWorkSpaceId()

    const [projects, setProjects] = useState<projects[]>([])
    const [members, setMembers] = useState<members[]>([])
    const [loading, setLoading] = useState(false)

    const fetchProjects = async () => {
        setLoading(true)

        try {

            const { data: ProjectsData } = await axios.get(`/api/workspaces/${workspaceId}/projects`)

            if (ProjectsData.success) {
                setProjects(ProjectsData.projects)
            }

        } catch (error) {

            console.error("Error fetching projects:", error)
            toast.add({
                type: "error",
                description: "An error occurred while fetching projects.",
            })

        } finally {
            setLoading(false)
        }

    }

    const fetchMembers = async () => {
        setLoading(true)

        try {

            const { data: MembersData } = await axios.get(`/api/workspaces/${workspaceId}/members`)

            if (MembersData.success) {
                console.log("MembersData:", MembersData.workspaceMembers)
                setMembers(MembersData.workspaceMembers)
            }

        } catch (error) {

            console.error("Error fetching members:", error)
            toast.add({
                type: "error",
                description: "An error occurred while fetching members.",
            })

        } finally {
            setLoading(false)
        }

    }

    useEffect(() => {

        const fetchData = async () => {

            try {

                await Promise.all([
                    fetchProjects(),
                    fetchMembers()
                ]);

            } catch (error) {

                console.error(error);
                toast.add({
                    type: "error",
                    description: "An error occurred while fetching projects & members Data.",
                })

            }

        };

        fetchData();
        
    }, [workspaceId]);

    const projectOptions = projects?.map((project) => ({
        id: project.projectId,
        name: project.name,
        imageUrl: project.imageUrl
    }))

    const memberOptions = members?.map((member) => ({
        id: member.workspaceMemberId,
        name: member.firstName + " " + member.lastName,
        userId: member.userId
    }))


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
        <CreateTaskForm
            projectOptions={projectOptions}
            memberOptions={memberOptions}
            onCancel={onCancel}
        />
    )

}



export default CreateTaskFormWrapper
