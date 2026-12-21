CREATE TABLE `workSpaceProjects` (
	`id` varchar(255) NOT NULL,
	`workspaceId` varchar(255) NOT NULL,
	`name` varchar(100) NOT NULL,
	`imageUrl` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `workSpaceProjects_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `workSpaceProjects` ADD CONSTRAINT `workSpaceProjects_workspaceId_workSpaces_workspaceId_fk` FOREIGN KEY (`workspaceId`) REFERENCES `workSpaces`(`workspaceId`) ON DELETE no action ON UPDATE no action;