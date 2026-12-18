import { auth } from "@clerk/nextjs/server";

import db from "@/db_config/connectDB";
import { workSpaces } from "@/db_config/schema/allSchemas";
import { eq } from "drizzle-orm";

import { redirect } from "next/navigation";

export const getWorkSpaceDetails = async ({ workspaceId }: { workspaceId: string }) => {

    const user = await auth();

    if (!user) {
        redirect("/sign-in");
    }

    const workspace = await db
        .select()
        .from(workSpaces)
        .where(eq(workSpaces.workspaceId, workspaceId));

    if (!workspace || workspace.length === 0) {
        redirect("/");
    }

    return {
        workspaceId: workspace[0].workspaceId,
        workspaceName: workspace[0].name,
        workspaceInviteCode: workspace[0].inviteCode,
    };

}

