import { auth } from "@clerk/nextjs/server";

import db from "@/db_config/connectDB";
import { workSpaceProjects } from "@/db_config/schema/allSchemas";
import { eq } from "drizzle-orm";

import { redirect } from "next/navigation";

export const getProjectDetails = async ({ projectId }: { projectId: string }) => {

    const user = await auth();

    if (!user) {
        redirect("/sign-in");
    }

    const [project] = await db
        .select()
        .from(workSpaceProjects)
        .where(eq(workSpaceProjects.id, projectId));

    if (!project) {
        throw new Error("Project not found");
    }

    return {
        projectName: project.name,
        projectImageUrl: project.imageUrl,
    };

}

