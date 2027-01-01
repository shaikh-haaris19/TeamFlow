import { getClerkId } from '@/lib/auth'
import { getWorkSpaceDetails } from '@/features/workspace/queries/getWorkSpaceDetails';

import WorkSpaceJoinClientPage from './client';
import PageError from '@/components/PageError';

interface WorkSpaceJoinPageProps {
    params: Promise<{ workspaceId: string }>;
}

const WorkSpaceJoinPage = async ({ params }: WorkSpaceJoinPageProps) => {

    const userId = await getClerkId();
    const { workspaceId } = await params;

    const workspace = await getWorkSpaceDetails({ workspaceId });

    if (!workspace) {
        return <PageError message="Workspace not found." />
    }

    return <WorkSpaceJoinClientPage
        initialValues={{
            workspaceId: workspace.workspaceId,
            workspaceName: workspace.workspaceName,
            imageUrl: workspace.imageUrl,
            workspaceInviteCode: workspace.workspaceInviteCode,
            workSpaceOwnerId: workspace.workSpaceOwnerId
        }}
    />
}

export default WorkSpaceJoinPage
