CREATE TABLE `narrative_cache` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`sceneId` varchar(128) NOT NULL,
	`contentType` varchar(64) NOT NULL,
	`content` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `narrative_cache_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `narrative_progress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`currentAct` int NOT NULL DEFAULT 1,
	`currentScene` int NOT NULL DEFAULT 0,
	`isCompleted` boolean NOT NULL DEFAULT false,
	`endingType` varchar(64),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `narrative_progress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_choices` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`sceneId` varchar(128) NOT NULL,
	`choiceKey` varchar(128) NOT NULL,
	`choiceValue` text NOT NULL,
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `user_choices_id` PRIMARY KEY(`id`)
);
