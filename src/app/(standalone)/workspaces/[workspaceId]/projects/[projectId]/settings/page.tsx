
import { getClerkId } from "@/lib/auth";
import { getProjectDetails } from "@/features/project/queries/getProjectDetails";

import ProjectIdSettingsClientPage from "./client";
import PageError from "@/components/PageError";

interface WorkSpaceIdSettingsPageProps {
  params: Promise<{ workspaceId: string, projectId: string }>;
}

const WorkSpaceProjectSettingsPage = async ({ params }: WorkSpaceIdSettingsPageProps) => {

  const userId = await getClerkId();
  const { workspaceId, projectId } = await params;

  const initialValues = await getProjectDetails({ projectId });

  if (!initialValues) {
    return <PageError message="Project not found" />
  }

  return <ProjectIdSettingsClientPage workspaceId={workspaceId} projectId={projectId} initialValues={initialValues} />
}

export default WorkSpaceProjectSettingsPage;
