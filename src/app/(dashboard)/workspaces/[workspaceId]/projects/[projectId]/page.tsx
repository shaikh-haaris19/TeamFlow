
import { getClerkId } from "@/lib/auth";
import { getProjectDetails } from "@/features/project/queries/getProjectDetails";

import ProjectIdClientPage from "./client";
import PageError from "@/components/PageError";

interface WorkSpaceProjectProps {

  params: Promise<{

    workspaceId: string;
    projectId: string;

  }>;

}

const WorkSpaceProject = async ({
  params,
}: WorkSpaceProjectProps) => {

  const userId = await getClerkId();
  const { workspaceId, projectId } = await params;

  const initialValues = await getProjectDetails({ projectId });

  if (!initialValues) {
    return <PageError message="Project not found" />
  }

  return <ProjectIdClientPage workspaceId={workspaceId} projectId={projectId} initialValues={initialValues} />

}

export default WorkSpaceProject