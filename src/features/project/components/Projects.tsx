'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

import UseWorkSpaceId from '@/features/workspace/hooks/use-workspace-id'
import UseProjectId from '@/features/project/hooks/use-project-id'
import { useCreateProjectModal } from '@/features/project/hooks/use-create-project-modal'

import ProjectAvatar from './ProjectAvatar'

import { RiAddCircleFill } from 'react-icons/ri'
import { toast } from '@/components/ui/toast'
import { Skeleton } from "@/components/ui/skeleton"

import axios from 'axios'

interface Project {
    projectId: string;
    name: string;
    imageUrl?: string;
}


const WorkSpaceProjects = () => {

    const pathname = usePathname()

    const workspaceId = UseWorkSpaceId()
    const projectId = UseProjectId()

    const [workspaceProjects, setWorkspaceProjects] = useState<Project[]>([])
    const [loading, setLoading] = useState(true)

    const { openModal } = useCreateProjectModal()

    const fetchWorkspaceProjects = async () => {

        setLoading(true)

        try {

            const { data } = await axios.get(`/api/workspaces/${workspaceId}/projects`)
            setWorkspaceProjects(data.projects)

        } catch (error) {

            console.error("Error fetching workspace projects:", error);
            toast.add({
                type: "error",
                description: "An error occurred while fetching the workspace projects.",
            })

        } finally {
            setLoading(false)
        }

    }

    useEffect(() => {

        fetchWorkspaceProjects()

    }, [workspaceId, projectId])

    return (

        loading ? (
            <div className="flex flex-col gap-y-2">

                {/* HEADER */}
                <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-20 bg-gray-300" />
                    <Skeleton className="size-5 rounded-full bg-gray-300" />
                </div>

                {/* PROJECT LIST */}
                {Array.from({ length: 2 }).map((_, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-md">

                        {/* PROJECT AVATAR */}
                        <Skeleton className="size-8 rounded-md shrink-0 bg-gray-300" />

                        {/* PROJECT NAME */}
                        <Skeleton className="h-4 flex-1 bg-gray-300" />

                    </div>
                ))}

            </div>

        ) : (

            <div className="flex flex-col gap-y-2">

                <div className="flex items-center justify-between">
                    <p className="text-sm uppercase text-neutral-500">Projects</p>
                    <RiAddCircleFill onClick={openModal} className="text-neutral-500 size-5 cursor-pointer hover:opacity-75 transition-opacity" />
                </div>

                {
                    workspaceProjects.length === 0 ? (

                        // NO PROJECTS FOUND FOR THE WORKSPACE
                        <p className="text-sm text-neutral-500">No projects found.</p>

                    ) : (

                        workspaceProjects.map((project: Project) => {

                            const ProjectHref = `/workspaces/${workspaceId}/projects/${project.projectId}`
                            const isActive = pathname === ProjectHref

                            return (
                                <Link key={project.projectId}
                                    href={ProjectHref}
                                >

                                    <div className={`flex items-center gap-3 p-3 rounded-md hover:opacity-75 hover:shadow-sm transition cursor-pointer text-neutral-500 ${isActive ? "bg-white shadow-sm hover:opacity-100 text-primary" : ""}`}>

                                        <ProjectAvatar name={project.name} imageUrl={project.imageUrl} />
                                        <span className="truncate text-sm">{project.name}</span>

                                    </div>

                                </Link>

                            )
                        })

                    )
                }



            </div>
        )

    )
}

export default WorkSpaceProjects
