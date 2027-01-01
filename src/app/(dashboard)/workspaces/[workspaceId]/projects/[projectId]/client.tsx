"use client";

import Link from "next/link";

import TaskSwitcher from "@/features/task/components/taskSwitcher";
import ProjectAvatar from "@/features/project/components/ProjectAvatar";

import { Button } from "@/components/ui/button";
import { PencilIcon } from "lucide-react";

interface ProjectIdClientPageProps {

    workspaceId: string;

    projectId: string;

    initialValues: {
        projectName: string;
        projectImageUrl: string | null;
    }

}

const ProjectIdClientPage = ({ workspaceId, projectId, initialValues }: ProjectIdClientPageProps) => {

    return (

        <div className="flex flex-col gap-y-4">

            <div className="flex items-center justify-between">

                <div className="flex items-center gap-x-2">

                    <ProjectAvatar
                        name={initialValues.projectName}
                        imageUrl={initialValues.projectImageUrl}
                        className="size-8"
                    />
                    <p className="text-lg font-semibold">{initialValues.projectName}</p>
                    
                </div>

                <div>
                    <Button variant="outline" size="lg" className="gap-x-2"
                        nativeButton={false}
                        render={

                            <Link href={`/workspaces/${workspaceId}/projects/${projectId}/settings`}
                                className="flex items-center gap-x-2"
                            >
                                <PencilIcon className="size-4 mr-2" />
                                Edit Project
                            </Link>

                        }
                    >
                    </Button>
                </div>

            </div>

            <TaskSwitcher hideProjectFilter={true} />

        </div>

    )

}

export default ProjectIdClientPage