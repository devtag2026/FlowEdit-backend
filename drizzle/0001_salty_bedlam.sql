CREATE TYPE "public"."broadcast_audience" AS ENUM('All', 'Contractors', 'Clients', 'Management');--> statement-breakpoint
CREATE TYPE "public"."broadcast_priority" AS ENUM('Immediate', 'Scheduled', 'Active', 'Admin');--> statement-breakpoint
CREATE TYPE "public"."broadcast_status" AS ENUM('scheduled', 'sent');--> statement-breakpoint
CREATE TYPE "public"."contractor_status" AS ENUM('pending', 'active', 'inactive');--> statement-breakpoint
CREATE TYPE "public"."project_platform" AS ENUM('instagram', 'facebook', 'tiktok', 'linkedin', 'youtube');--> statement-breakpoint
CREATE TYPE "public"."project_status" AS ENUM('submitted', 'processing', 'review', 'error', 'completed');--> statement-breakpoint
CREATE TYPE "public"."subscription_plan" AS ENUM('free', 'pro', 'enterprise');--> statement-breakpoint
CREATE TYPE "public"."user_role" AS ENUM('admin', 'client', 'contractor');--> statement-breakpoint
CREATE TABLE "profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"role" "user_role" DEFAULT 'client' NOT NULL,
	"first_name" text,
	"last_name" text,
	"plan" "subscription_plan" DEFAULT 'free',
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "profiles_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "projects" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"description" text,
	"status" "project_status" DEFAULT 'submitted' NOT NULL,
	"platform" "project_platform" NOT NULL,
	"progress" integer DEFAULT 0,
	"client_id" uuid NOT NULL,
	"contractor_id" uuid,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "contractors" (
	"id" uuid PRIMARY KEY NOT NULL,
	"onboarding_step" integer DEFAULT 1,
	"total_projects" integer DEFAULT 0,
	"completed_projects" integer DEFAULT 0,
	"avg_rating" numeric(3, 2) DEFAULT '0',
	"status" "contractor_status" DEFAULT 'pending',
	"can_accept_projects" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "clients" (
	"id" uuid PRIMARY KEY NOT NULL,
	"company_name" text,
	"client_type" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "broadcasts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"content" text NOT NULL,
	"audience" "broadcast_audience" NOT NULL,
	"priority" "broadcast_priority" NOT NULL,
	"status" "broadcast_status" DEFAULT 'sent' NOT NULL,
	"scheduled_for" timestamp,
	"sent_at" timestamp,
	"views" integer DEFAULT 0,
	"created_by" uuid NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "projects" ADD CONSTRAINT "projects_client_id_profiles_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."profiles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "projects" ADD CONSTRAINT "projects_contractor_id_profiles_id_fk" FOREIGN KEY ("contractor_id") REFERENCES "public"."profiles"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "contractors" ADD CONSTRAINT "contractors_id_profiles_id_fk" FOREIGN KEY ("id") REFERENCES "public"."profiles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "clients" ADD CONSTRAINT "clients_id_profiles_id_fk" FOREIGN KEY ("id") REFERENCES "public"."profiles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "broadcasts" ADD CONSTRAINT "broadcasts_created_by_profiles_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."profiles"("id") ON DELETE cascade ON UPDATE no action;