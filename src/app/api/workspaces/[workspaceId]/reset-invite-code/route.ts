import db from "@/db_config/connectDB";
import { workSpaces } from "@/db_config/schema/workSpace";

import { eq } from "drizzle-orm";

import { getClerkId } from "@/lib/auth";
import GetRole from "@/lib/getRole";
import genInviteCode from "@/lib/genInviteCode";

import { NextResponse } from "next/server";



// RESET THE inviteCode OF A SPECIFIC WORKSPACE BY workspaceId
export async function POST(req: Request, { params }: { params: Promise<{ workspaceId: string }> }) {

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

        const newInviteCode = genInviteCode();

        // RESET THE inviteCode OF THE WORKSPACE
        await db
            .update(workSpaces)
            .set({ inviteCode: newInviteCode })
            .where(eq(workSpaces.workspaceId, workspaceId));


        return NextResponse.json({
            success: true,
            message: "Workspace Invite Code reset successfully",
            newInviteCode
        });

    } catch (error) {

        console.error("Error fetching workspace:", error);

        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );

    }
}