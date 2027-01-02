import { mysqlTable, varchar, mysqlEnum, int, date, timestamp } from 'drizzle-orm/mysql-core';
import { users, workSpaces, workSpaceProjects } from './allSchemas';

export const projectTasks = mysqlTable("tasks", {

    id: varchar({ length: 255 }).primaryKey(),

    workspaceId: varchar({ length: 255 }).notNull().references(() => workSpaces.workspaceId),

    projectId: varchar({ length: 255 }).notNull().references(() => workSpaceProjects.id),

    assignedId: varchar({ length: 255 }).notNull().references(() => users.clerkId),

    name: varchar({ length: 100 }).notNull(),

    description: varchar({ length: 2000 }),

    dueDate: date({ mode: "string" }).notNull(),

    status: mysqlEnum(["BACKLOG", "TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"]).notNull(),

    position: int().notNull(),

    createdAt: timestamp().defaultNow().notNull(),

});
