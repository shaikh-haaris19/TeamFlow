import db from "@/db_config/connectDB";

import { workSpaceProjects } from "@/db_config/schema/workSpaceProject";

import { eq, desc } from "drizzle-orm";

import { getClerkId } from "@/lib/auth";
import GetRole from "@/lib/getRole";

import { randomUUID } from "crypto";
import { NextRequest } from "next/server";


// CREATE PROJECT API
export async function POST(req: Request, { params }: { params: Promise<{ workspaceId: string }> }) {

    try {

        const { workspaceId } = await params;
        const clerkId = await getClerkId();

        const getRole = await GetRole({ workspaceId, userId: clerkId });

        // CHECK IF USER IS A MEMBER/ADMIN OF THE WORKSPACE 
        if (!getRole) {
            return Response.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { name, imageUrl } = await req.json();

        // GENERATE A UNIQUE PROJECT ID
        const projectId = randomUUID();

        // SAVE THE PROJECT TO THE DATABASE
        await db
            .insert(workSpaceProjects)
            .values({
                id: projectId,
                workspaceId,
                name,
                imageUrl
            });

        return Response.json({ success: true, message: "Project created successfully", projectId }, { status: 201 });

    } catch (error) {

        console.error("Error creating workspace:", error);

        if (error instanceof Error) {
            console.error("Error message:", error.message);
            console.error("Error stack:", error.stack);
        }


        return Response.json({ message: "Error creating workspace" }, { status: 500 });

    }

}


// GET ALL PROJECTS API
export async function GET(req: Request, { params }: { params: Promise<{ workspaceId: string }> }) {

    try {

        const clerkId = await getClerkId();
        const { workspaceId } = await params;

        const getRole = await GetRole({ workspaceId, userId: clerkId });

        // CHECK IF USER IS A MEMBER/ADMIN OF THE WORKSPACE 
        if (!getRole) {
            return Response.json({ message: "Unauthorized" }, { status: 401 });
        }

        const projects = await db
            .select({
                projectId: workSpaceProjects.id,
                name: workSpaceProjects.name,
                imageUrl: workSpaceProjects.imageUrl
            })
            .from(workSpaceProjects)
            .where(eq(workSpaceProjects.workspaceId, workspaceId))
            .orderBy(desc(workSpaceProjects.createdAt));

        return Response.json({ success: true, projects }, { status: 200 });

    } catch (error) {

        console.error("Error creating workspace:", error);

        if (error instanceof Error) {
            console.error("Error message:", error.message);
            console.error("Error stack:", error.stack);
        }


        return Response.json({ message: "Error creating workspace" }, { status: 500 });

    }

}

// UPDATE PROJECT API
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ workspaceId: string }> }) {

    try {

        // GETS THE USER ID OF THE CURRENTLY LOGGED-IN USER
        const userId = await getClerkId();

        // GETS THE WORKSPACE ID FROM THE QUERY PARAMS
        const { workspaceId } = await params;

        // GET THE ROLE OF THE CURRENT USER IN THE SPECIFIED WORKSPACE
        const userRoleInWorkspace = await GetRole({ workspaceId, userId });

        // USER MUST BE A MEMBER/ADMIN OF THE WORKSPACE TO UPDATE IT
        if (!userRoleInWorkspace) {
            return Response.json({ message: "Unauthorized" }, { status: 403 });
        }

        // GET THE UPDATED DATA FROM THE REQUEST BODY & projectId FROM QUERY PARAMS
        const { name, imageUrl } = await req.json();
        const projectId = req.nextUrl.searchParams.get('projectId');

        if (!projectId) {
            return Response.json({ error: "Project ID is required" }, { status: 400 });
        }

        // UPDATE THE WORKSPACE DETAILS IN THE DATABASE
        await db.update(workSpaceProjects)
            .set({
                name,
                imageUrl
            })
            .where(eq(workSpaceProjects.id, projectId));

        return Response.json({ success: true, message: "Project updated successfully", projectId }, { status: 200 });

    } catch (error) {

        console.error("Error updating project:", error);
        return Response.json({ message: "Error updating project" }, { status: 500 });
        
    }

}