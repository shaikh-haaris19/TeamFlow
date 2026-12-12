CREATE TABLE `workSpacesMembers` (
	`id` varchar(255) NOT NULL,
	`userId` varchar(255) NOT NULL,
	`workspaceId` varchar(255) NOT NULL,
	`role` enum('ADMIN','MEMBER') NOT NULL,
	`joinedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `workSpacesMembers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `workSpacesMembers` ADD CONSTRAINT `workSpacesMembers_userId_users_clerkId_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`clerkId`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `workSpacesMembers` ADD CONSTRAINT `workSpacesMembers_workspaceId_workSpaces_workspaceId_fk` FOREIGN KEY (`workspaceId`) REFERENCES `workSpaces`(`workspaceId`) ON DELETE no action ON UPDATE no action;