CREATE TABLE `users` (
	`clerkId` varchar(255) NOT NULL,
	`firstName` varchar(100),
	`lastName` varchar(100),
	`email` varchar(255) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `users_clerkId` PRIMARY KEY(`clerkId`)
);
