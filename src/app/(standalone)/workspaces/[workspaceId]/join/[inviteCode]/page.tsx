import { getClerkId } from '@/lib/auth'
import { getWorkSpaceDetails } from '@/features/workspace/queries/getWorkSpaceDetails';

import JoinWorkspaceForm from '@/features/workspace/components/JoinWorkspaceForm';

interface WorkSpaceJoinPageProps {
    params: Promise<{ workspaceId: string }>;
}

const WorkSpaceJoinPage = async ({ params }: WorkSpaceJoinPageProps) => {

    const userId = await getClerkId();
    const { workspaceId } = await params;

    const workspace = await getWorkSpaceDetails({ workspaceId });


    return (
        <div className="w-full lg:max-w-xl">
            <JoinWorkspaceForm initialValues={
                {
                    workspaceId: workspace.workspaceId,
                    workspaceName: workspace.workspaceName,
                    workspaceInviteCode: workspace.workspaceInviteCode
                }
            } />
        </div>
    )
}

export default WorkSpaceJoinPage
