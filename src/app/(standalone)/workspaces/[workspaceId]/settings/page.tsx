
import { getClerkId } from "@/lib/auth";

import db from "@/db_config/connectDB";
import { workSpaces } from "@/db_config/schema/allSchemas";
import { eq } from "drizzle-orm";

import UpdateWorkSpaceForm from "@/components/workspace/UpdateWorkspaceForm";

import { redirect } from "next/navigation";

interface WorkSpaceIdSettingsPageProps {
  params: Promise<{ workspaceId: string }>;
}

const WorkSpaceIdSettingsPage = async ({ params }: WorkSpaceIdSettingsPageProps) => {

  const userId = await getClerkId();
  const { workspaceId } = await params;

  const [workspace] = await db
    .select()
    .from(workSpaces)
    .where(eq(workSpaces.workspaceId, workspaceId));

  if (!workspace) {
    redirect(`workspaces/${workspaceId}`);
  }

  return (
    <div className="w-full lg:max-w-xl">
      <UpdateWorkSpaceForm

        initialValues={{
          workspaceId,
          name: workspace.name,
          imageUrl: workspace.imageUrl || undefined,
          inviteCode: workspace.inviteCode,
        }}

      />
    </div>
  )
}

export default WorkSpaceIdSettingsPage;
