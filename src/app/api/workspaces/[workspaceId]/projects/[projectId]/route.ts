import db from "@/db_config/connectDB";
import { workSpaces } from "@/db_config/schema/workSpace";

import { eq } from "drizzle-orm";

import { getClerkId } from "@/lib/auth";
import { getProjectDetails } from "@/lib/getProjectDetails";
import getRole from "@/lib/getRole";

import { NextResponse } from "next/server";
import { workSpaceProjects } from "@/db_config/schema/workSpaceProject";



// DELETE A SPECIFIC WORKSPACE BY workspaceId
export async function DELETE(req: Request, { params }: { params: Promise<{ workspaceId: string; projectId: string }> }) {

    try {

        const { workspaceId, projectId } = await params;
        const userId = await getClerkId();

        const userRole = await getRole({ workspaceId, userId });

        // CHECK IF THE USER IS THE OWNER/MEMBER OF THE WORKSPACE
        if (!userRole) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }


        // TODO : DELETE ALL THE TASKS ASSOCIATED WITH THE PROJECT BEFORE DELETING THE PROJECT ITSELF


        // DELETE THE PROJECT OF THE SPECIFIED WORKSPACE
        await db
            .delete(workSpaceProjects)
            .where(eq(workSpaceProjects.id, projectId));


        return NextResponse.json({
            success: true,
            message: "Project deleted successfully",
            deletedProjectId: projectId
        });

    } catch (error) {

        console.error("Error fetching workspace:", error);

        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );

    }
}