
import { getClerkId } from "@/lib/auth";

import { getWorkSpaceDetails } from "@/features/workspace/queries/getWorkSpaceDetails";
import WorkSpaceIdSettingsClientPage from "./client";

import PageError from "@/components/PageError";

interface WorkSpaceIdSettingsPageProps {
  params: Promise<{ workspaceId: string }>;
}

const WorkSpaceIdSettingsPage = async ({ params }: WorkSpaceIdSettingsPageProps) => {

  const userId = await getClerkId();
  const { workspaceId } = await params;

  const workspaceDetails = await getWorkSpaceDetails({ workspaceId });

  if (!workspaceDetails) {
    return <PageError message="Workspace not found." />
  }

  if (workspaceDetails.workSpaceOwnerId !== userId) {
    return <PageError message="You are not authorized to access this workspace settings." />
  }

  return <WorkSpaceIdSettingsClientPage initialValues={workspaceDetails} />

}

export default WorkSpaceIdSettingsPage;
