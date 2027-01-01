import { auth } from "@clerk/nextjs/server";

import db from "@/db/connectDB";
import { workSpaces } from "@/db/schema/allSchemas";
import { eq } from "drizzle-orm";

import { redirect } from "next/navigation";

export const getWorkSpaceDetails = async ({ workspaceId }: { workspaceId: string }) => {

    const user = await auth();

    if (!user) {
        redirect("/sign-in");
    }

    const [workspace] = await db
        .select()
        .from(workSpaces)
        .where(eq(workSpaces.workspaceId, workspaceId));

    if (!workspace) {
        throw new Error("Workspace not found");
    }

    return {
        workspaceId: workspace.workspaceId,
        workspaceName: workspace.name,
        imageUrl: workspace.imageUrl || undefined,
        workspaceInviteCode: workspace.inviteCode,
        workSpaceOwnerId: workspace.workspaceOwnerId,
    };

}

