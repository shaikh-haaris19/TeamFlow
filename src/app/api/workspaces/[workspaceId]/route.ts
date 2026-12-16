import db from "@/db_config/connectDB";
import { workSpaces } from "@/db_config/schema/workSpace";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";


// GETS A SPECIFIC WORKSPACE BY workspaceId
export async function GET({ params }: { params: Promise<{ workspaceId: string }> }) {

    try {

        const { workspaceId } = await params;

        const workspace = await db
            .select()
            .from(workSpaces)
            .where(eq(workSpaces.workspaceId, workspaceId));

        if (!workspace) {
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