import db from "@/db_config/connectDB";
import { workSpaces } from "@/db_config/schema/workSpace";
import { workSpacesMembers } from "@/db_config/schema/workSpaceMember";

import { getClerkId } from "@/lib/auth";
import GetRole from "@/lib/getRole";

import { eq, and } from "drizzle-orm";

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
                { error: "Unauthorized" },
                { status: 403 }
            );
        }

        // GET USER INFO TO BE DELETED ALONG WITH WORKSPACE OWNER ID
        const [memberToDelete] = await db
            .select({
                userId: workSpacesMembers.userId,
                workspaceOwnerId: workSpaces.workspaceOwnerId,
            })
            .from(workSpacesMembers)
            .innerJoin(
                workSpaces,
                eq(workSpacesMembers.workspaceId, workSpaces.workspaceId)
            )
            .where(
                and(
                    eq(workSpacesMembers.id, memberId),
                    eq(workSpacesMembers.workspaceId, workspaceId)
                )
            );

        if (!memberToDelete) {
            return NextResponse.json({
                success: false,
                error: "Member not found",
            }, { status: 404 });
        }

        // PROTECT WORKSPACE OWNER FROM DELETION
        if (memberToDelete.userId === memberToDelete.workspaceOwnerId) {
            return NextResponse.json({
                success: false,
                error: "Cannot delete workspace owner",
            }, { status: 400 });
        }

        // PREVENT SELF-DELETION
        if (memberToDelete.userId === userId) {
            return NextResponse.json(
                { error: "Admins cannot remove themselves" },
                { status: 403 }
            );
        }

        // DELETE THE MEMBER FROM THE WORKSPACE
        await db
            .delete(workSpacesMembers)
            .where(
                and(
                    eq(workSpacesMembers.id, memberId),
                    eq(workSpacesMembers.workspaceId, workspaceId)
                )
            );

        return NextResponse.json({
            success: true,
            message: "Member deleted successfully",
        });

    } catch (error) {

        console.error("Error deleting workspace member:", error);
        return Response.json({ message: "Error deleting workspace member" }, { status: 500 });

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

        // VALIDATE REQ BODY
        const { role } = await req.json();

        if (!["ADMIN", "MEMBER"].includes(role)) {
            return NextResponse.json(
                { error: "Invalid role" },
                { status: 400 }
            );
        }

        // GET THE USER INFO ALONG WITH WORKSPACE OWNER ID WHOSE ROLE IS TO BE CHANGED IN THE WORKSPACE
        const [memberToUpdate] = await db
            .select({
                userId: workSpacesMembers.userId,
                workspaceOwnerId: workSpaces.workspaceOwnerId,
                role: workSpacesMembers.role,
            })
            .from(workSpacesMembers)
            .innerJoin(
                workSpaces,
                eq(workSpacesMembers.workspaceId, workSpaces.workspaceId)
            )
            .where(
                and(
                    eq(workSpacesMembers.id, memberId),
                    eq(workSpacesMembers.workspaceId, workspaceId)
                )
            );

        if (!memberToUpdate) {
            return NextResponse.json({
                success: false,
                error: "Member not found",
            }, { status: 404 });
        }

        // PROTECT WORKSPACE OWNER FROM ROLE CHANGE
        if (memberToUpdate.userId === memberToUpdate.workspaceOwnerId) {
            return NextResponse.json({
                success: false,
                error: "Cannot change the role of the workspace owner",
            }, { status: 403 });
        }

        // PREVENT SELF-ROLE CHANGE 
        if (memberToUpdate.userId === userId) {
            return NextResponse.json({
                success: false,
                error: "Admins cannot change their own role",
            }, { status: 403 });
        }

        // PREVENT UNNECESSARY ROLE CHANGE
        if (memberToUpdate.role === role) {
            return NextResponse.json({
                success: false,
                error: "The member already has this role",
            }, { status: 400 });
        }


        // UPDATE THE ROLE OF THE MEMBER IN THE WORKSPACE
        await db
            .update(workSpacesMembers)
            .set({ role })
            .where(
                and(
                    eq(workSpacesMembers.id, memberId),
                    eq(workSpacesMembers.workspaceId, workspaceId)
                )
            );

        return NextResponse.json({
            success: true,
            message: "Member role updated successfully",
        });

    } catch (error) {

        console.error("Error updating workspace member role:", error);
        return Response.json({ message: "Error updating workspace member role" }, { status: 500 });

    }

}
