import { auth } from "@clerk/nextjs/server";

import db from "@/db/connectDB";
import { workSpacesMembers } from "@/db/schema/workSpaceMember";
import { eq } from "drizzle-orm";

import { redirect } from "next/navigation";

export const getProjectDetails = async ({ workspaceId }: { workspaceId: string }) => {

    const user = await auth();

    if (!user) {
        redirect("/sign-in");
    }

    const members = await db
        .select()
        .from(workSpacesMembers)
        .where(eq(workSpacesMembers.projectId, projectId));

    if (!project) {
        throw new Error("Project not found");
    }

    return {
        projectName: project.name,
        projectImageUrl: project.imageUrl,
    };

}

