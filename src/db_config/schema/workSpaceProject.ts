import { mysqlTable, varchar, timestamp } from 'drizzle-orm/mysql-core';
import { workSpaces } from './allSchemas';

export const workSpaceProjects = mysqlTable("workSpaceProjects", {

    id: varchar({ length: 255 }).primaryKey(),

    workspaceId: varchar({ length: 255 }).notNull().references(() => workSpaces.workspaceId),

    name: varchar({ length: 100 }).notNull(),

    imageUrl: varchar({ length: 500 }),

    createdAt: timestamp().defaultNow().notNull(),

    updatedAt: timestamp()
        .defaultNow()
        .onUpdateNow()
        .notNull(),

});
