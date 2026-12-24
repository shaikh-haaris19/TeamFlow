import db from "@/db/connectDB";
import { workSpaces } from "@/db/schema/workSpace";

import { eq } from "drizzle-orm";

import { getClerkId } from "@/lib/auth";
import { getWorkSpaceDetails } from "@/features/workspace/queries/getWorkSpaceDetails";

import { NextResponse } from "next/server";



// DELETE A SPECIFIC WORKSPACE BY workspaceId
export async function DELETE(req: Request, { params }: { params: Promise<{ workspaceId: string }> }) {

    try {

        const { workspaceId } = await params;
        const userId = await getClerkId();

        const workSpaceDetails = await getWorkSpaceDetails({ workspaceId });

        if(!workSpaceDetails || workSpaceDetails.workSpaceOwnerId !== userId) {
            return NextResponse.json(
                { error: "Only the workspace owner can delete the workspace" },
                { status: 403 }
            );
        }

        // TODO : DELETE ALL THE ASSOCIATED THINGS WITH THE WORKSPACE (LIKE PROJECTS, MEMBERS, TASKS, ETC.)

        // DELETE THE WORKSPACE FROM THE DATABASE
        await db
            .delete(workSpaces)
            .where(eq(workSpaces.workspaceId, workspaceId));


        return NextResponse.json({
            success: true,
            message: "Workspace deleted successfully",
            deletedWorkspaceId: workspaceId
        });

    } catch (error) {

        console.error("Error fetching workspace:", error);

        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );

    }
}