CREATE TABLE `members` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`is_user` integer DEFAULT false NOT NULL,
	`pin_code` text,
	`created_at` text DEFAULT (CURRENT_TIMESTAMP)
);
--> statement-breakpoint
CREATE TABLE `scenarios` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`title` text NOT NULL,
	`system_id` integer NOT NULL,
	`trailer_image_url` text,
	`created_at` text DEFAULT (CURRENT_TIMESTAMP),
	CONSTRAINT `fk_scenarios_system_id_systems_id_fk` FOREIGN KEY (`system_id`) REFERENCES `systems`(`id`)
);
--> statement-breakpoint
CREATE TABLE `session_participants` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`session_id` integer NOT NULL,
	`member_id` integer NOT NULL,
	`role` text NOT NULL,
	`character_name` text,
	`is_lost` integer DEFAULT false NOT NULL,
	CONSTRAINT `fk_session_participants_session_id_sessions_id_fk` FOREIGN KEY (`session_id`) REFERENCES `sessions`(`id`),
	CONSTRAINT `fk_session_participants_member_id_members_id_fk` FOREIGN KEY (`member_id`) REFERENCES `members`(`id`)
);
--> statement-breakpoint
CREATE TABLE `sessions` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`scenario_id` integer NOT NULL,
	`system_id` integer NOT NULL,
	`ended_at` text NOT NULL,
	`days_count` integer DEFAULT 1 NOT NULL,
	`ending` text,
	`memo` text,
	`image_url` text,
	`created_at` text DEFAULT (CURRENT_TIMESTAMP),
	CONSTRAINT `fk_sessions_scenario_id_scenarios_id_fk` FOREIGN KEY (`scenario_id`) REFERENCES `scenarios`(`id`),
	CONSTRAINT `fk_sessions_system_id_systems_id_fk` FOREIGN KEY (`system_id`) REFERENCES `systems`(`id`)
);
--> statement-breakpoint
CREATE TABLE `systems` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL UNIQUE
);
