import { pgTable, uuid, timestamp, integer, boolean, numeric } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { contractorStatusEnum } from "./enums.js";
import { profiles } from "./profiles.js";

export const contractors = pgTable("contractors", {
  id: uuid("id")
    .primaryKey()
    .references(() => profiles.id, { onDelete: "cascade" }),
  onboardingStep: integer("onboarding_step").default(1),
  totalProjects: integer("total_projects").default(0),
  completedProjects: integer("completed_projects").default(0),
  avgRating: numeric("avg_rating", { precision: 3, scale: 2 }).default("0"),
  status: contractorStatusEnum("status").default("pending"),
  canAcceptProjects: boolean("can_accept_projects").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const contractorsRelations = relations(contractors, ({ one }) => ({
  profile: one(profiles, {
    fields: [contractors.id],
    references: [profiles.id],
  }),
}));