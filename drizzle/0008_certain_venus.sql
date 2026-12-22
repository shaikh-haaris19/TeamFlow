CREATE TABLE `tasks` (
	`id` varchar(255) NOT NULL,
	`workspaceId` varchar(255) NOT NULL,
	`projectId` varchar(255) NOT NULL,
	`assignedId` varchar(255) NOT NULL,
	`name` varchar(100) NOT NULL,
	`description` varchar(2000),
	`dueDate` timestamp NOT NULL,
	`status` enum('BACKLOG','TODO','IN_PROGRESS','IN_REVIEW','DONE') NOT NULL,
	`position` int NOT NULL,
	CONSTRAINT `tasks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `tasks` ADD CONSTRAINT `tasks_workspaceId_workSpaces_workspaceId_fk` FOREIGN KEY (`workspaceId`) REFERENCES `workSpaces`(`workspaceId`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `tasks` ADD CONSTRAINT `tasks_projectId_workSpaceProjects_id_fk` FOREIGN KEY (`projectId`) REFERENCES `workSpaceProjects`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `tasks` ADD CONSTRAINT `tasks_assignedId_users_clerkId_fk` FOREIGN KEY (`assignedId`) REFERENCES `users`(`clerkId`) ON DELETE no action ON UPDATE no action;