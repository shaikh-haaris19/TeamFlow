import { mysqlTable, varchar } from 'drizzle-orm/mysql-core';

export const workSpaces = mysqlTable("workSpaces", {

    workspaceId: varchar({ length: 255 }).primaryKey(),

    name: varchar({ length: 100 }).notNull(),

    imageUrl: varchar({ length: 500 }),

    inviteCode: varchar({ length: 32 }).notNull(),

});
