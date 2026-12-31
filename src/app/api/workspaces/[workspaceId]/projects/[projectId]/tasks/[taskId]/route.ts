import db from "@/db/connectDB";

import { projectTasks, users, workSpaceProjects, workSpaces } from "@/db/schema/allSchemas";

import { eq, and, sql } from "drizzle-orm";

import { getClerkId } from "@/lib/auth";
import getRole from "@/lib/getRole";

import { NextResponse } from "next/server";



// DELETE A SPECIFIC TASK BY taskId
export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ workspaceId: string; projectId: string; taskId: string }> }
) {

    try {

        const { workspaceId, projectId, taskId } = await params;
        const userId = await getClerkId();

        const userRole = await getRole({ workspaceId, userId });

        // CHECK IF THE USER IS THE OWNER/MEMBER OF THE WORKSPACE
        if (!userRole) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        // DELETE THE TASK OF THE SPECIFIED PROJECT
        await db
            .delete(projectTasks)
            .where(
                and(
                    eq(projectTasks.id, taskId),
                    eq(projectTasks.projectId, projectId),
                )
            );


        return NextResponse.json({
            success: true,
            message: "Task deleted successfully",
        });

    } catch (error) {

        console.error("Error deleting task :", error);

        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );

    }
}



// GET A SPECIFIC TASK BY taskId
export async function GET(
    req: Request,
    { params }: { params: Promise<{ workspaceId: string; projectId: string; taskId: string }> }
) {

    try {

        const { workspaceId, projectId, taskId } = await params;
        const userId = await getClerkId();

        const userRole = await getRole({ workspaceId, userId });

        // CHECK IF THE USER IS THE OWNER/MEMBER OF THE WORKSPACE
        if (!userRole) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        // GET THE TASK OF THE SPECIFIED PROJECT
        const [task] = await db
            .select({
                id: projectTasks.id,
                name: projectTasks.name,
                description: projectTasks.description,
                status: projectTasks.status,
                assignedId: projectTasks.assignedId,
                dueDate: projectTasks.dueDate,
                projectId: projectTasks.projectId,
                workspaceId: projectTasks.workspaceId,
                ProjectName: workSpaceProjects.name,
                ProjectImgUrl: workSpaceProjects.imageUrl,
                assignee: sql<string>`
                    CONCAT(${users.firstName}, ' ', ${users.lastName})
                `,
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
            .where(
                and(
                    eq(projectTasks.id, taskId),
                    eq(projectTasks.projectId, projectId),
                    eq(projectTasks.workspaceId, workspaceId),
                )
            );

        if (!task) {
            return NextResponse.json(
                { error: "Task not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            taskDetails: task,
        });

    } catch (error) {

        console.error("Error fetching task :", error);

        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );

    }
}