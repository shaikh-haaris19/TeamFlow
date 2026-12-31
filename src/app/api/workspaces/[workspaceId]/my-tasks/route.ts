import db from "@/db/connectDB";
import { z } from "zod";

import {
    users,
    workSpaces,
    workSpaceProjects,
    projectTasks,
} from "@/db/schema/allSchemas";

import { and, asc, eq, like, SQL } from "drizzle-orm";

import { getClerkId } from "@/lib/auth";
import GetRole from "@/lib/getRole";

import { NextRequest, NextResponse } from "next/server";


const querySchema = z.object({
    status: z.enum([
        "BACKLOG",
        "TODO",
        "IN_PROGRESS",
        "IN_REVIEW",
        "DONE",
    ]).nullish(),

    search: z.string().nullish(),

    projectId: z.string().nullish(),

    dueDate: z.string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .nullish(),
});


export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ workspaceId: string }> }
) {

    try {

        const { workspaceId } = await params;

        const userId = await getClerkId();

        // VERIFY AUTHENTICATION
        if (!userId) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const userRole = await GetRole({ workspaceId, userId });

        // CHECK IF USER IS A MEMBER/ADMIN OF THE WORKSPACE
        if (!userRole) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }


        // PARSE QUERY PARAMETERS
        const parseQuery = querySchema.safeParse(
            Object.fromEntries(req.nextUrl.searchParams)
        );

        if (!parseQuery.success) {
            return NextResponse.json(
                { error: "Invalid query parameters" },
                { status: 400 }
            );
        }

        const { status, search, dueDate, projectId } = parseQuery.data;


        // BUILD CONDITIONS FOR QUERYING TASKS
        // ONLY FETCH TASKS ASSIGNED TO THE CURRENT USER
        const conditions: SQL[] = [
            eq(projectTasks.workspaceId, workspaceId),
            eq(projectTasks.assignedId, userId),
        ];


        // FILTER BY STATUS
        if (status) {
            conditions.push(
                eq(projectTasks.status, status)
            );
        }


        // FILTER BY TASK NAME
        if (search) {
            conditions.push(
                like(projectTasks.name, `%${search}%`)
            );
        }


        // FILTER BY DUE DATE
        if (dueDate) {
            conditions.push(
                eq(projectTasks.dueDate, dueDate)
            );
        }

        // FILTER BY PROJECTID
        if (projectId) {
            conditions.push(
                eq(projectTasks.projectId, projectId)
            );
        }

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
                    imageUrl: workSpaceProjects.imageUrl,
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
            .orderBy(
                asc(workSpaceProjects.name),
                asc(projectTasks.position)
            );


        return NextResponse.json(
            {
                success: true,
                message: "Tasks retrieved successfully",
                tasks,
            },
            { status: 200 }
        );


    } catch (error) {

        console.error("Error retrieving tasks:", error);

        if (error instanceof Error) {
            console.error("Error message:", error.message);
            console.error("Error stack:", error.stack);
        }

        return NextResponse.json(
            { message: "Error retrieving tasks" },
            { status: 500 }
        );

    }

}