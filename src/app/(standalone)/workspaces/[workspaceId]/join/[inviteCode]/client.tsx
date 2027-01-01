"use client";

import JoinWorkspaceForm from '@/features/workspace/components/JoinWorkspaceForm';

interface WorkSpaceJoinClientPageProps {
    
    initialValues: {
        workspaceId: string;
        workspaceName: string;
        imageUrl: string | undefined;
        workspaceInviteCode: string;
        workSpaceOwnerId: string;
    }
    
}

const WorkSpaceJoinClientPage = ({ initialValues }: WorkSpaceJoinClientPageProps) => {

    return (
        <div className="w-full lg:max-w-xl">
            <JoinWorkspaceForm initialValues={
                {
                    workspaceId: initialValues.workspaceId,
                    workspaceName: initialValues.workspaceName,
                    workspaceInviteCode: initialValues.workspaceInviteCode,
                }
            } />
        </div>
    )
    
}

export default WorkSpaceJoinClientPage
