import db from "@/db_config/connectDB";

import { workSpaceProjects } from "@/db_config/schema/workSpaceProject";

import { eq, desc } from "drizzle-orm";

import { getClerkId } from "@/lib/auth";
import GetRole from "@/lib/getRole";

import { randomUUID } from "crypto";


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