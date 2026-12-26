import db from "@/db/connectDB";
import { z } from "zod";

import { users, workSpaces } from "@/db/schema/allSchemas";
import { workSpaceProjects } from "@/db/schema/workSpaceProject";
import { projectTasks } from "@/db/schema/tasks";

import { eq, desc, asc, and, SQL, like } from "drizzle-orm";

import { getClerkId } from "@/lib/auth";
import GetRole from "@/lib/getRole";

import { randomUUID } from "crypto";

import { NextRequest, NextResponse } from "next/server";


// CREATE TASK API
export async function POST(req: NextRequest, { params }: { params: Promise<{ workspaceId: string, projectId: string }> }) {

    try {

        const { workspaceId, projectId } = await params;
        const userId = await getClerkId();

        const userRole = await GetRole({ workspaceId, userId });

        // CHECK IF USER IS A MEMBER/ADMIN OF THE WORKSPACE 
        if (!userRole) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { name, description, status, assignedId, dueDate } = await req.json();

        const [highestPositionTask] = await db
            .select({
                position: projectTasks.position
            })
            .from(projectTasks)
            .where(
                and(
                    eq(projectTasks.projectId, projectId),
                    eq(projectTasks.workspaceId, workspaceId),
                    eq(projectTasks.status, status)
                )
            )
            .orderBy(desc(projectTasks.position))
            .limit(1);


        // USEFULL FOR POSITIONING IN KANBAN BOARD
        const newPosition = highestPositionTask ? highestPositionTask.position + 1000 : 1000;


        // SAVE THE TASK TO THE DATABASE
        const taskId = randomUUID();

        await db
            .insert(projectTasks)
            .values({
                id: taskId,
                workspaceId,
                projectId,
                assignedId,
                name,
                description,
                status,
                dueDate,
                position: newPosition
            });

        return NextResponse.json({ success: true, message: "Task created successfully", taskId }, { status: 201 });

    } catch (error) {

        console.error("Error creating workspace:", error);

        if (error instanceof Error) {
            console.error("Error message:", error.message);
            console.error("Error stack:", error.stack);
        }


        return NextResponse.json({ message: "Error creating workspace" }, { status: 500 });

    }

}



// GET ALL TASKS API : EXAMPLE /api/workspaces/ws123/projects/pr456/tasks?status=TODO&assigneeId=user789&search=auth

const querySchema = z.object({
    assigneeId: z.string().nullish(),
    status: z.enum(["BACKLOG", "TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"]).nullish(),
    search: z.string().nullish(),
    dueDate: z.string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .nullish(),
});

export async function GET(req: NextRequest, { params }: { params: Promise<{ workspaceId: string, projectId: string }> }) {

    try {

        const { workspaceId, projectId } = await params;
        const userId = await getClerkId();

        const userRole = await GetRole({ workspaceId, userId });

        // CHECK IF USER IS A MEMBER/ADMIN OF THE WORKSPACE 
        if (!userRole) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // PARSE QUERY PARAMETERS
        const parseQuery = querySchema.safeParse(
            Object.fromEntries(req.nextUrl.searchParams)
        )

        if (!parseQuery.success) {
            return NextResponse.json({ error: "Invalid query parameters" }, { status: 400 });
        }

        const { assigneeId, status, search, dueDate } = parseQuery.data;

        const [project] = await db
            .select({
                id: workSpaceProjects.id,
            })
            .from(workSpaceProjects)
            .where(
                and(
                    eq(workSpaceProjects.id, projectId),
                    eq(workSpaceProjects.workspaceId, workspaceId)
                )
            )
            .limit(1);

        if (!project) {
            return NextResponse.json(
                { message: "Project not found" },
                { status: 404 }
            );
        }

        // BUILD CONDITIONS FOR QUERYING TASKS BASED ON FILTERS
        const conditions: SQL[] = [
            eq(projectTasks.workspaceId, workspaceId),
            eq(projectTasks.projectId, projectId),
        ];

        if (status) {
            conditions.push(eq(projectTasks.status, status));
        }

        if (assigneeId) {
            conditions.push(eq(projectTasks.assignedId, assigneeId));
        }

        if (search) {
            conditions.push(like(projectTasks.name, `%${search}%`));
        }

        console.log("Due Date Filter:", dueDate);

        if (dueDate) {
            conditions.push(
                eq(projectTasks.dueDate, dueDate)
            );
        }


        console.log("Conditions for querying tasks:", conditions);

        // FETCH TASKS WITH ASSOCIATED PROJECT AND ASSIGNEE DETAILS
        const tasks = await db
            .select({
                task: projectTasks,

                workspace: {
                    id: workSpaces.workspaceId,
                    name: workSpaces.name,
                },

                project: {
                    id: workSpaceProjects.id,
                    name: workSpaceProjects.name,
                },

                assignee: {
                    id: users.clerkId,
                    firstName: users.firstName,
                    lastName: users.lastName,
                    email: users.email,
                },
            })
            .from(projectTasks)
            .leftJoin(
                workSpaceProjects,
                eq(projectTasks.projectId, workSpaceProjects.id)
            )
            .leftJoin(
                workSpaces,
                eq(projectTasks.workspaceId, workSpaces.workspaceId)
            )
            .leftJoin(
                users,
                eq(projectTasks.assignedId, users.clerkId)
            )
            .where(and(...conditions))
            .orderBy(asc(projectTasks.position));


        return NextResponse.json({ success: true, message: "Task retrieved successfully", tasks }, { status: 200 });

    } catch (error) {

        console.error("Error retrieving tasks:", error);

        if (error instanceof Error) {
            console.error("Error message:", error.message);
            console.error("Error stack:", error.stack);
        }

        return NextResponse.json({ message: "Error retrieving tasks" }, { status: 500 });

    }

}




// UPDATE TASK API
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ workspaceId: string, projectId: string }> }) {

    try {

        const { workspaceId, projectId } = await params;
        const userId = await getClerkId();

        const userRole = await GetRole({ workspaceId, userId });

        // CHECK IF USER IS A MEMBER/ADMIN OF THE WORKSPACE 
        if (!userRole) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // GET THE TASK_ID FROM THE QUERY PARAMETERS
        const taskId = req.nextUrl.searchParams.get("taskId");
        if (!taskId) {
            return NextResponse.json({ error: "Missing task ID" }, { status: 400 });
        }

        const { name, description, status, assignedId, dueDate } = await req.json();

        // UPDATE THE TASK IN THE DATABASE
        await db
            .update(projectTasks)
            .set({
                name,
                description,
                status,
                assignedId,
                dueDate: new Date(dueDate)
            })
            .where(
                and(
                    eq(projectTasks.id, taskId),
                    eq(projectTasks.projectId, projectId),
                )
            );

        return NextResponse.json({ success: true, message: "Task updated successfully" }, { status: 200 });

    } catch (error) {

        console.error("Error updating task:", error);

        if (error instanceof Error) {
            console.error("Error message:", error.message);
            console.error("Error stack:", error.stack);
        }


        return NextResponse.json({ message: "Error updating task" }, { status: 500 });

    }

}