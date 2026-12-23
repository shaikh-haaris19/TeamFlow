import db from "@/db_config/connectDB";
import { users } from "@/db_config/schema/allSchemas";
import { workSpacesMembers } from "@/db_config/schema/workSpaceMember";

import { getClerkId } from "@/lib/auth";
import GetRole from "@/lib/getRole";

import { eq, desc } from "drizzle-orm";

import { NextResponse } from "next/server";


// GET WORKSPACE MEMBERS
export async function GET(req: Request, { params }: { params: Promise<{ workspaceId: string }> }) {

    try {

        const { workspaceId } = await params;
        const userId = await getClerkId();

        const userRole = await GetRole({ workspaceId, userId });

        // CHECK IF USER HAS JOINED THE WORKSPACE OR NOT
        if (!userRole) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        // GET ALL THE MEMBERS OF THE WORKSPACE
        const workspaceMembers = await db
            .select({
                workspaceMemberId: workSpacesMembers.id,
                role: workSpacesMembers.role,
                userId: users.clerkId,
                firstName: users.firstName,
                lastName: users.lastName,
                email: users.email,
            })
            .from(workSpacesMembers)
            .innerJoin(
                users,
                eq(workSpacesMembers.userId, users.clerkId)
            )
            .where(eq(workSpacesMembers.workspaceId, workspaceId))
            .orderBy(desc(workSpacesMembers.joinedAt));

        return NextResponse.json({
            success: true,
            workspaceMembers
        });


    } catch (error) {

        console.error("Error fetching workspace members:", error);
        return Response.json({ message: "Error fetching workspace members" }, { status: 500 });

    }

}
