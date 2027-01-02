"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useTaskContext } from "@/features/task/context/taskContext";

import ProjectAvatar from "@/features/project/components/ProjectAvatar";
import AnalyticsPage from "@/components/shared/Analytics";
import TaskSwitcher from "@/features/task/components/taskSwitcher";

import { Button } from "@/components/ui/button";
import { PencilIcon } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import EditTaskModal from "@/features/task/components/EditTaskModal";

interface ProjectIdClientPageProps {

    workspaceId: string;

    projectId: string;

    initialValues: {
        projectName: string;
        projectImageUrl: string | null;
    }

}

const ProjectIdClientPage = ({ workspaceId, projectId, initialValues }: ProjectIdClientPageProps) => {

    const { fetchProjectAnalytics, isFetchingAnalytics, projectAnalytics } = useTaskContext()

    useEffect(() => {
        fetchProjectAnalytics();
    }, []);


    return (

        <div className="flex flex-col gap-y-4">

            <EditTaskModal />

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

            {
                isFetchingAnalytics ? (
                    <div className="w-full overflow-x-auto border rounded-lg">
                        <div className="flex w-max min-w-full">

                            {Array.from({ length: 5 }).map((_, i) => (
                                <div key={i} className="flex items-center w-[220px] shrink-0">

                                    <Card className="w-full border-none shadow-none ring-0 outline-none">
                                        <CardHeader className="gap-3">

                                            {/* Title + percentage indicator */}
                                            <div className="flex items-center gap-3">
                                                <Skeleton className="h-5 w-28" />
                                                <Skeleton className="h-4 w-12" />
                                            </div>

                                            {/* Analytics value */}
                                            <Skeleton className="h-9 w-16" />

                                        </CardHeader>
                                    </Card>

                                    {i !== 4 && (
                                        <Separator orientation="vertical" className="h-full" />
                                    )}

                                </div>
                            ))}

                        </div>
                    </div>
                ) : (
                    <AnalyticsPage analyticsData={projectAnalytics} />
                )
            }

            <TaskSwitcher hideProjectFilter={true} />

        </div>

    )

}

export default ProjectIdClientPage