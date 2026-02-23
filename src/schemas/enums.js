import { pgEnum } from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", [
  "admin", 
  "client", 
  "contractor"
]);

export const projectStatusEnum = pgEnum("project_status", [
  "submitted",
  "processing",
  "review",
  "error",
  "completed"
]);

export const projectPlatformEnum = pgEnum("project_platform", [
  "instagram",
  "facebook",
  "tiktok",
  "linkedin",
  "youtube"
]);

export const contractorStatusEnum = pgEnum("contractor_status", [
  "pending",
  "active",
  "inactive"
]);

export const broadcastAudienceEnum = pgEnum("broadcast_audience", [
  "All",
  "Contractors",
  "Clients",
  "Management"
]);

export const broadcastPriorityEnum = pgEnum("broadcast_priority", [
  "Immediate",
  "Scheduled",
  "Active",
  "Admin"
]);

export const broadcastStatusEnum = pgEnum("broadcast_status", [
  "scheduled",
  "sent"
]);

export const subscriptionPlanEnum = pgEnum("subscription_plan", [
  "free",
  "pro",
  "enterprise"
]);