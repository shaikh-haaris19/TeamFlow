
import { getClerkId } from "@/lib/auth";

import { getProjectDetails } from "@/lib/getProjectDetails";
import UpdateProjectForm from "@/components/workspace/workSpaceProject/UpdateProjectForm";

interface WorkSpaceIdSettingsPageProps {
  params: Promise<{ workspaceId: string, projectId: string }>;
}

const WorkSpaceProjectSettingsPage = async ({ params }: WorkSpaceIdSettingsPageProps) => {

  const userId = await getClerkId();
  const { workspaceId, projectId } = await params;

  const initialValues = await getProjectDetails({ projectId });

  return (
    <div className="w-full lg:max-w-xl">
      <UpdateProjectForm

        initialValues={{
          workspaceId,
          projectId,
          name: initialValues.projectName,
          imageUrl: initialValues.projectImageUrl || undefined,
        }}

      />
    </div>
  )
}

export default WorkSpaceProjectSettingsPage;
