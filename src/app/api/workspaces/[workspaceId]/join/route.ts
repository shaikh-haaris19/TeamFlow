import db from "@/db_config/connectDB";
import { workSpaces } from "@/db_config/schema/workSpace";
import { workSpacesMembers } from "@/db_config/schema/workSpaceMember";

import { eq } from "drizzle-orm";

import { getClerkId } from "@/lib/auth";
import GetRole from "@/lib/getRole";

import { randomUUID } from "crypto";

import { NextResponse } from "next/server";



// RESET THE inviteCode OF A SPECIFIC WORKSPACE BY workspaceId
export async function POST(req: Request, { params }: { params: Promise<{ workspaceId: string }> }) {

    try {

        const { workspaceId } = await params;
        const userId = await getClerkId();

        const userRole = await GetRole({ workspaceId, userId });

        if (userRole) {
            return NextResponse.json(
                { error: "Already a Member" },
                { status: 400 }
            );
        }

        const { code } = await req.json();

        const workspace = await db
            .select()
            .from(workSpaces)
            .where(eq(workSpaces.workspaceId, workspaceId));

        if (!workspace.length) {
            return NextResponse.json(
                { error: "Workspace not found" },
                { status: 404 }
            );
        }

        if (workspace[0].inviteCode !== code) {
            return NextResponse.json(
                { error: "Invalid invite code" },
                { status: 400 }
            );
        }

        // ADD THE USER TO THE WORKSPACE AS A MEMBER
        await db
            .insert(workSpacesMembers)
            .values({
                id: randomUUID(),
                userId,
                workspaceId,
                role: "MEMBER"
            });

        return NextResponse.json({
            success: true,
            message: "Joined workspace successfully",
        });

    } catch (error) {

        console.error("Error fetching workspace:", error);

        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );

    }
}