import { mysqlTable, timestamp, varchar } from 'drizzle-orm/mysql-core';

export const users = mysqlTable("users", {
    
    clerkId: varchar({ length: 255 }).primaryKey(),

    firstName: varchar({ length: 100 }),

    lastName: varchar({ length: 100 }),

    email: varchar({ length: 255 }).notNull(),

    createdAt: timestamp().defaultNow().notNull(),

    updatedAt: timestamp()
        .defaultNow()
        .onUpdateNow()
        .notNull(),

});
