import db from "@/db_config/connectDB";

import { workSpacesMembers } from "@/db_config/schema/workSpaceMember";
import { workSpaces } from "@/db_config/schema/workSpace";

import { getClerkId } from "@/lib/auth";

import { eq, desc } from "drizzle-orm";

import { randomUUID } from "crypto";
import genInviteCode from "@/lib/genInviteCode";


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

        // SAVE THE WORKSPACE TO THE DATABASE
        await db.insert(workSpaces).values({
            workspaceId,
            name,
            imageUrl,
            inviteCode
        });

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

            console.log("Fetched Workspaces:", userAssociatedWorkspaces);

        return Response.json({ success: true, workspaces: userAssociatedWorkspaces }, { status: 200 });

    } catch (error) {

        console.error("Error fetching workspaces:", error);
        return Response.json({ message: "Error fetching workspaces" }, { status: 500 });

    }

}