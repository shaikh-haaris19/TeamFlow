import { mysqlTable, varchar, timestamp, mysqlEnum } from 'drizzle-orm/mysql-core';
import { users } from './users';
import { workSpaces } from './allSchemas';

export const workSpacesMembers = mysqlTable("workSpacesMembers", {

    id: varchar({ length: 255 }).primaryKey(),

    userId: varchar({ length: 255 }).notNull().references(() => users.clerkId),

    workspaceId: varchar({ length: 255 }).notNull().references(() => workSpaces.workspaceId),

    role: mysqlEnum(["ADMIN", "MEMBER"]).notNull(),

    joinedAt: timestamp().defaultNow().notNull(),
    
});
