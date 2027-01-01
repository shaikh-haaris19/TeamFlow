"use client";

import UpdateWorkSpaceForm from "@/features/workspace/components/UpdateWorkspaceForm";

interface WorkSpaceIdSettingsPageProps {

    initialValues: {
        workspaceId: string;
        workspaceName: string;
        imageUrl: string | undefined;
        workspaceInviteCode: string;
        workSpaceOwnerId: string;
    }

}

const WorkSpaceIdSettingsClientPage = ({ initialValues }: WorkSpaceIdSettingsPageProps) => {

    return (

        <div className="w-full lg:max-w-xl">
            <UpdateWorkSpaceForm

                initialValues={{
                    workspaceId: initialValues.workspaceId,
                    name: initialValues.workspaceName,
                    imageUrl: initialValues.imageUrl,
                    inviteCode: initialValues.workspaceInviteCode,
                }}

            />
        </div>

    )
}

export default WorkSpaceIdSettingsClientPage;
