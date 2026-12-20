import db from "@/db_config/connectDB";
import { NextRequest } from "next/server";

import { workSpacesMembers } from "@/db_config/schema/workSpaceMember";
import { workSpaces } from "@/db_config/schema/workSpace";

import { getClerkId } from "@/lib/auth";

import { eq, desc } from "drizzle-orm";

import { randomUUID } from "crypto";
import genInviteCode from "@/lib/genInviteCode";
import GetRole from "@/lib/getRole";


// CREATE WORKSPACE API
export async function POST(req: Request) {

    try {

        // GET WORKSPACE NAME
        const { name, imageUrl } = await req.json();

        // GET USER CLERK ID
        const clerkId = await getClerkId();

        // GENERATE A UNIQUE WORKSPACE ID
        const workspaceId = randomUUID();

        // GET A UNIQUE INVITE CODE
        const inviteCode = genInviteCode();

        console.log(workspaceId, name, imageUrl, inviteCode, clerkId);

        // SAVE THE WORKSPACE TO THE DATABASE
        await db.insert(workSpaces).values({
            workspaceId,
            name,
            imageUrl,
            inviteCode,
            workspaceOwnerId: clerkId
        });

        console.log("Workspace created successfully:", workspaceId);

        // ASSOCIATE THE USER WITH THE WORKSPACE
        await db.insert(workSpacesMembers).values({
            id: randomUUID(),
            userId: clerkId,
            workspaceId,
            role: "ADMIN"
        });

        return Response.json({ success: true, message: "Workspace created successfully", workspaceId }, { status: 201 });

    } catch (error) {

        console.error("Error creating workspace:", error);

        if (error instanceof Error) {
            console.error("Error message:", error.message);
            console.error("Error stack:", error.stack);
        }


        return Response.json({ message: "Error creating workspace" }, { status: 500 });

    }

}


// GET WORKSPACES API
export async function GET() {

    try {

        const currentUserId = await getClerkId();

        // FETCH ALL WORKSPACES ASSOCIATED WITH THE CURRENT USER
        const userAssociatedWorkspaces = await db.select({
            workspaceId: workSpaces.workspaceId,
            name: workSpaces.name,
            imageUrl: workSpaces.imageUrl
        })
            .from(workSpaces)
            .innerJoin(
                workSpacesMembers,
                eq(workSpaces.workspaceId, workSpacesMembers.workspaceId)
            )
            .where(eq(workSpacesMembers.userId, currentUserId))
            .orderBy(desc(workSpacesMembers.joinedAt));

        return Response.json({ success: true, workspaces: userAssociatedWorkspaces }, { status: 200 });

    } catch (error) {

        console.error("Error fetching workspaces:", error);
        return Response.json({ message: "Error fetching workspaces" }, { status: 500 });

    }

}



// UPDATE WORKSPACES API
export async function PATCH(req: NextRequest) {

    try {

        // GETS THE USER ID OF THE CURRENTLY LOGGED-IN USER
        const userId: string = await getClerkId();

        // GETS THE WORKSPACE ID FROM THE QUERY PARAMS
        const workspaceId: string | null = req.nextUrl.searchParams.get('workspaceId');

        if (!workspaceId) {
            return Response.json(
                { message: "Workspace ID is required" },
                { status: 400 }
            );
        }


        // GET THE ROLE OF THE CURRENT USER IN THE SPECIFIED WORKSPACE
        const userRoleInWorkspace = await GetRole({ workspaceId, userId });

        // CHECK IF THE USER IS AN ADMIN IN THE SPECIFIED WORKSPACE
        if (!userRoleInWorkspace || userRoleInWorkspace.role !== "ADMIN") {
            return Response.json({ message: "Unauthorized" }, { status: 403 });
        }

        // GET THE UPDATED DATA FROM THE REQUEST BODY
        const { name, imageUrl } = await req.json();

        // UPDATE THE WORKSPACE DETAILS IN THE DATABASE
        await db.update(workSpaces)
            .set({
                name,
                imageUrl
            })
            .where(eq(workSpaces.workspaceId, workspaceId));

        return Response.json({ success: true, message: "Workspace updated successfully", workspaceId }, { status: 200 });

    } catch (error) {

        console.error("Error updating workspace:", error);
        return Response.json({ message: "Error updating workspace" }, { status: 500 });

    }

}