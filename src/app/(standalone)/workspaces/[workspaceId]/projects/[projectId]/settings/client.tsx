"use client";

import UpdateProjectForm from "@/features/project/components/UpdateProjectForm";

interface ProjectIdSettingsClientPageProps {

    workspaceId: string;

    projectId: string;

    initialValues: {
        projectName: string;
        projectImageUrl: string | null;
    }

}

const ProjectIdSettingsClientPage = ({ workspaceId, projectId, initialValues }: ProjectIdSettingsClientPageProps) => {

    return (
        <div className="w-full lg:max-w-xl">
            <UpdateProjectForm

                initialValues={{
                    workspaceId,
                    projectId,
                    name: initialValues.projectName,
                    imageUrl: initialValues.projectImageUrl ?? undefined,
                }}

            />
        </div>
    )
}

export default ProjectIdSettingsClientPage;
