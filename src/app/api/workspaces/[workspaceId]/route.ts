import db from "@/db_config/connectDB";
import { workSpaces } from "@/db_config/schema/workSpace";

import { eq } from "drizzle-orm";

import { getClerkId } from "@/lib/auth";
import GetRole from "@/lib/getRole";

import { NextResponse } from "next/server";


// GETS A SPECIFIC WORKSPACE BY workspaceId
export async function GET(req: Request, { params }: { params: Promise<{ workspaceId: string }> }) {

    try {

        const { workspaceId } = await params;

        const workspace = await db
            .select()
            .from(workSpaces)
            .where(eq(workSpaces.workspaceId, workspaceId));

        if (workspace.length === 0) {
            return NextResponse.json(
                { error: "Workspace not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(workspace[0]);

    } catch (error) {

        console.error("Error fetching workspace:", error);

        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );

    }
}


// DELETE A SPECIFIC WORKSPACE BY workspaceId
export async function DELETE(req: Request, { params }: { params: Promise<{ workspaceId: string }> }) {

    try {

        const { workspaceId } = await params;
        const userId = await getClerkId();

        const userRole = await GetRole({ workspaceId, userId });

        if (!userRole || userRole.role !== "ADMIN") {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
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