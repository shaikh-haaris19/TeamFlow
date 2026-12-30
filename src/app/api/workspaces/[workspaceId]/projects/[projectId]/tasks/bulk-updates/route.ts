import db from "@/db/connectDB";
import { z } from "zod";

import { projectTasks } from "@/db/schema/tasks";

import { eq, and, inArray } from "drizzle-orm";

import { getClerkId } from "@/lib/auth";
import GetRole from "@/lib/getRole";

import { NextRequest, NextResponse } from "next/server";
import { TaskStatus } from "@/features/task/types/taskStatus";



const reqBodySchema = z.object({

    tasks: z.array(

        z.object({
            id: z.string(),
            status: z.enum(TaskStatus),
            position: z.number().min(1000).max(1000000),
        })

    ),

});


// BULK UPDATE TASKS API
export async function POST(req: NextRequest, { params }: { params: Promise<{ workspaceId: string, projectId: string }> }) {

    try {

        const { workspaceId, projectId } = await params;
        const userId = await getClerkId();


        const body = await req.json();

        // VALIDATE REQUEST BODY
        const parseQuery = reqBodySchema.safeParse(body);

        if (!parseQuery.success) {
            return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
        }

        const TasksToUpdate = await db
            .select({
                workspaceId: projectTasks.workspaceId,
                projectId: projectTasks.projectId,
            })
            .from(projectTasks)
            .where(
                inArray(
                    projectTasks.id,
                    parseQuery.data.tasks.map(task => task.id)
                )
            );

        if (TasksToUpdate.length !== parseQuery.data.tasks.length) {
            return NextResponse.json({ error: "Some tasks do not exist" }, { status: 404 });
        }



        // ALL TASKS MUST BELONG TO THE SAME WORKSPACE AND PROJECT 
        const workspaceIds = new Set(TasksToUpdate.map(task => task.workspaceId));
        const projectIds = new Set(TasksToUpdate.map(task => task.projectId));

        if (workspaceIds.size !== 1 || workspaceIds.values().next().value !== workspaceId) {
            return NextResponse.json({ error: "All tasks must belong to the same workspace" }, { status: 400 });
        }

        if (projectIds.size !== 1 || projectIds.values().next().value !== projectId) {
            return NextResponse.json({ error: "All tasks must belong to the same project" }, { status: 400 });
        }


        // AUTHORIZATION CHECK
        const userRole = await GetRole({ workspaceId, userId });

        if (!userRole) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }



        // BULK UPDATE TASKS IN THE DATABASE
        const updatedTasks = await db.transaction(async (tx) => {

            for (const task of parseQuery.data.tasks) {

                await tx
                    .update(projectTasks)
                    .set({
                        status: task.status,
                        position: task.position,
                    })
                    .where(
                        and(
                            eq(projectTasks.id, task.id),
                            eq(projectTasks.workspaceId, workspaceId),
                            eq(projectTasks.projectId, projectId)
                        )
                    );

            }

        });

        return NextResponse.json({ success: true, message: "Tasks updated successfully", updatedTasks }, { status: 200 });

    } catch (error) {

        console.error("Error creating workspace:", error);

        if (error instanceof Error) {
            console.error("Error message:", error.message);
            console.error("Error stack:", error.stack);
        }


        return NextResponse.json({ message: "Error creating workspace" }, { status: 500 });

    }

}