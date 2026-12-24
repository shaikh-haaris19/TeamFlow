import { mysqlTable, varchar } from 'drizzle-orm/mysql-core';
import { users } from './allSchemas';

export const workSpaces = mysqlTable("workSpaces", {

    workspaceId: varchar({ length: 255 }).primaryKey(),

    name: varchar({ length: 100 }).notNull(),

    imageUrl: varchar({ length: 500 }),

    workspaceOwnerId: varchar({ length: 255 }).notNull().references(() => users.clerkId),

    inviteCode: varchar({ length: 32 }).notNull(),

});
