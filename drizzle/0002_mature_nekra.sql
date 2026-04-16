CREATE TYPE "public"."gender" AS ENUM('male', 'female');--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "dateOfBirth" date;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "gender" "gender";