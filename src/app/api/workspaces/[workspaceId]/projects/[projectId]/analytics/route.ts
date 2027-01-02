import db from "@/db/connectDB";

import { workSpaceProjects } from "@/db/schema/workSpaceProject";
import { projectTasks } from "@/db/schema/allSchemas";

import { eq, and, gte, lte, not, lt } from "drizzle-orm";

import { getClerkId } from "@/lib/auth";
import getRole from "@/lib/getRole";

import { NextResponse } from "next/server";

import { startOfMonth, endOfMonth, subMonths } from "date-fns";
import { format } from "date-fns";



// DELETE A SPECIFIC WORKSPACE BY workspaceId
export async function GET(req: Request, { params }: { params: Promise<{ workspaceId: string; projectId: string }> }) {

    try {

        const { workspaceId, projectId } = await params;
        const userId = await getClerkId();

        const userRole = await getRole({ workspaceId, userId });

        // CHECK IF THE USER IS THE OWNER/MEMBER OF THE WORKSPACE
        if (!userRole) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        // FETCH THE PROJECT OF THE SPECIFIED WORKSPACE
        const [project] = await db
            .select()
            .from(workSpaceProjects)
            .where(eq(workSpaceProjects.id, projectId))

        if (!project) {
            return NextResponse.json(
                { error: "Project not found" },
                { status: 404 }
            );
        }

        const now = new Date();
        const thisMonthStart = startOfMonth(now);
        const thisMonthEnd = endOfMonth(now);
        const lastMonthStart = startOfMonth(subMonths(now, 1));
        const lastMonthEnd = endOfMonth(subMonths(now, 1));

        // FETCH THIS MONTH TASKS OF THE SPECIFIED PROJECT
        const thisMonthTasks = await db
            .select()
            .from(workSpaceProjects)
            .leftJoin(
                projectTasks,
                eq(workSpaceProjects.id, projectTasks.projectId)
            )
            .where(
                and(
                    eq(workSpaceProjects.id, projectId),
                    gte(projectTasks.createdAt, thisMonthStart),
                    lte(projectTasks.createdAt, thisMonthEnd)
                )
            );

        // FETCH LAST MONTH TASKS OF THE SPECIFIED PROJECT
        const lastMonthTasks = await db
            .select()
            .from(workSpaceProjects)
            .leftJoin(
                projectTasks,
                eq(workSpaceProjects.id, projectTasks.projectId)
            )
            .where(
                and(
                    eq(workSpaceProjects.id, projectId),
                    gte(projectTasks.createdAt, lastMonthStart),
                    lte(projectTasks.createdAt, lastMonthEnd)
                )
            );

        const taskCountForThisMonth = thisMonthTasks.length;
        const taskCountForLastMonth = lastMonthTasks.length;
        const countDifference = taskCountForThisMonth - taskCountForLastMonth;

        // FETCH THIS MONTH ASSIGNED TASKS OF THE SPECIFIED PROJECT
        const thisMonthAssignedTasks = await db
            .select()
            .from(workSpaceProjects)
            .leftJoin(
                projectTasks,
                eq(workSpaceProjects.id, projectTasks.projectId)
            )
            .where(
                and(
                    eq(workSpaceProjects.id, projectId),
                    eq(projectTasks.assignedId, userId),
                    gte(projectTasks.createdAt, thisMonthStart),
                    lte(projectTasks.createdAt, thisMonthEnd)
                )
            );

        // FETCH LAST MONTH ASSIGNED TASKS OF THE SPECIFIED PROJECT
        const lastMonthAssignedTasks = await db
            .select()
            .from(workSpaceProjects)
            .leftJoin(
                projectTasks,
                eq(workSpaceProjects.id, projectTasks.projectId)
            )
            .where(
                and(
                    eq(workSpaceProjects.id, projectId),
                    eq(projectTasks.assignedId, userId),
                    gte(projectTasks.createdAt, lastMonthStart),
                    lte(projectTasks.createdAt, lastMonthEnd)
                )
            );

        const assignedTaskCountForThisMonth = thisMonthAssignedTasks.length;
        const assignedTaskCountForLastMonth = lastMonthAssignedTasks.length;
        const assignedCountDifference = assignedTaskCountForThisMonth - assignedTaskCountForLastMonth;

        // FETCH THIS MONTH INCOMPLETED TASKS OF THE SPECIFIED PROJECT
        const thisMonthIncompletedTasks = await db
            .select()
            .from(workSpaceProjects)
            .leftJoin(
                projectTasks,
                eq(workSpaceProjects.id, projectTasks.projectId)
            )
            .where(
                and(
                    eq(workSpaceProjects.id, projectId),
                    not(
                        eq(projectTasks.status, "DONE")
                    ),
                    gte(projectTasks.createdAt, thisMonthStart),
                    lte(projectTasks.createdAt, thisMonthEnd)
                )
            );

        // FETCH LAST MONTH INCOMPLETED TASKS OF THE SPECIFIED PROJECT
        const lastMonthIncompletedTasks = await db
            .select()
            .from(workSpaceProjects)
            .leftJoin(
                projectTasks,
                eq(workSpaceProjects.id, projectTasks.projectId)
            )
            .where(
                and(
                    eq(workSpaceProjects.id, projectId),
                    not(
                        eq(projectTasks.status, "DONE")
                    ),
                    gte(projectTasks.createdAt, lastMonthStart),
                    lte(projectTasks.createdAt, lastMonthEnd)
                )
            );

        const incompletedTaskCountForThisMonth = thisMonthIncompletedTasks.length;
        const incompletedTaskCountForLastMonth = lastMonthIncompletedTasks.length;
        const incompletedCountDifference = incompletedTaskCountForThisMonth - incompletedTaskCountForLastMonth;

        // FETCH THIS MONTH COMPLETED TASKS OF THE SPECIFIED PROJECT
        const thisMonthCompletedTasks = await db
            .select()
            .from(workSpaceProjects)
            .leftJoin(
                projectTasks,
                eq(workSpaceProjects.id, projectTasks.projectId)
            )
            .where(
                and(
                    eq(workSpaceProjects.id, projectId),
                    eq(projectTasks.status, "DONE"),
                    gte(projectTasks.createdAt, thisMonthStart),
                    lte(projectTasks.createdAt, thisMonthEnd)
                )
            );

        // FETCH LAST MONTH COMPLETED TASKS OF THE SPECIFIED PROJECT
        const lastMonthCompletedTasks = await db
            .select()
            .from(workSpaceProjects)
            .leftJoin(
                projectTasks,
                eq(workSpaceProjects.id, projectTasks.projectId)
            )
            .where(
                and(
                    eq(workSpaceProjects.id, projectId),
                    eq(projectTasks.status, "DONE"),
                    gte(projectTasks.createdAt, lastMonthStart),
                    lte(projectTasks.createdAt, lastMonthEnd)
                )
            );

        const completedTaskCountForThisMonth = thisMonthCompletedTasks.length;
        const completedTaskCountForLastMonth = lastMonthCompletedTasks.length;
        const completedCountDifference = completedTaskCountForThisMonth - completedTaskCountForLastMonth;

        // FETCH THIS MONTH OVERDUE TASKS OF THE SPECIFIED PROJECT
        const thisMonthOverdueTasks = await db
            .select()
            .from(workSpaceProjects)
            .leftJoin(
                projectTasks,
                eq(workSpaceProjects.id, projectTasks.projectId)
            )
            .where(
                and(
                    eq(workSpaceProjects.id, projectId),
                    not(
                        eq(projectTasks.status, "DONE")
                    ),
                    lt(projectTasks.dueDate,  format(now, "yyyy-MM-dd")),
                    gte(projectTasks.createdAt, thisMonthStart),
                    lte(projectTasks.createdAt, thisMonthEnd)
                )
            );

        // FETCH LAST MONTH OVERDUE TASKS OF THE SPECIFIED PROJECT
        const lastMonthOverdueTasks = await db
            .select()
            .from(workSpaceProjects)
            .leftJoin(
                projectTasks,
                eq(workSpaceProjects.id, projectTasks.projectId)
            )
            .where(
                and(
                    eq(workSpaceProjects.id, projectId),
                    not(
                        eq(projectTasks.status, "DONE")
                    ),
                    lt(projectTasks.dueDate, format(now, "yyyy-MM-dd")),
                    gte(projectTasks.createdAt, lastMonthStart),
                    lte(projectTasks.createdAt, lastMonthEnd)
                )
            );

        const overdueTaskCountForThisMonth = thisMonthOverdueTasks.length;
        const overdueTaskCountForLastMonth = lastMonthOverdueTasks.length;
        const overdueCountDifference = overdueTaskCountForThisMonth - overdueTaskCountForLastMonth;

        return NextResponse.json({
            success: true,
            data: {

                taskCountForThisMonth,
                taskCountForLastMonth,
                countDifference,

                assignedTaskCountForThisMonth,
                assignedTaskCountForLastMonth,
                assignedCountDifference,

                incompletedTaskCountForThisMonth,
                incompletedTaskCountForLastMonth,
                incompletedCountDifference,

                completedTaskCountForThisMonth,
                completedTaskCountForLastMonth,
                completedCountDifference,

                overdueTaskCountForThisMonth,
                overdueTaskCountForLastMonth,
                overdueCountDifference

            }
        });

    } catch (error) {

        console.error("Error fetching Project analytics data:", error);

        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );

    }
}