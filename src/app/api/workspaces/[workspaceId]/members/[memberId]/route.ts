import db from "@/db_config/connectDB";
import { workSpacesMembers } from "@/db_config/schema/workSpaceMember";

import { getClerkId } from "@/lib/auth";
import GetRole from "@/lib/getRole";

import { eq } from "drizzle-orm";

import { NextResponse } from "next/server";



// DELETE WORKSPACE MEMBERS
export async function DELETE(req: Request, { params }: { params: Promise<{ workspaceId: string, memberId: string }> }) {

    try {

        const { workspaceId, memberId } = await params;
        const userId = await getClerkId();

        const userRole = await GetRole({ workspaceId, userId });

        // CHECK IF USER IS AN ADMIN OF THE WORKSPACE OR NOT
        if (!userRole || userRole.role !== "ADMIN") {
            return NextResponse.json(
                { error: "Forbidden" },
                { status: 403 }
            );
        }

        // DELETE THE MEMBER FROM THE WORKSPACE
        await db
            .delete(workSpacesMembers)
            .where(
                eq(workSpacesMembers.id, memberId),
            );
            

        // AFTER DELETING A MEMBER, GET ALL OTHER MEMBERS OF THE WORKSPACE
        const remainingMembers = await db
            .select()
            .from(workSpacesMembers)
            .where(
                eq(workSpacesMembers.workspaceId, workspaceId)
            )


        return NextResponse.json({
            success: true,
            message: "Member deleted successfully",
            remainingMembers
        });

    } catch (error) {

        console.error("Error fetching workspace members:", error);
        return Response.json({ message: "Error fetching workspace members" }, { status: 500 });

    }

}


// CHANGE THE ROLE OF A WORKSPACE MEMBER
export async function PATCH(req: Request, { params }: { params: Promise<{ workspaceId: string, memberId: string }> }) {

    try {

        const { workspaceId, memberId } = await params;
        const userId = await getClerkId();

        const userRole = await GetRole({ workspaceId, userId });

        // CHECK IF USER IS AN ADMIN OF THE WORKSPACE OR NOT
        if (!userRole || userRole.role !== "ADMIN") {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 403 }
            );
        }

        const { role } = await req.json();

        // UPDATE THE ROLE OF THE MEMBER IN THE WORKSPACE
        await db
            .update(workSpacesMembers)
            .set({ role })
            .where(
                eq(workSpacesMembers.id, memberId),
            );

        return NextResponse.json({
            success: true,
            message: "Member role updated successfully",
        });

    } catch (error) {

        console.error("Error fetching workspace members:", error);
        return Response.json({ message: "Error fetching workspace members" }, { status: 500 });

    }

}
