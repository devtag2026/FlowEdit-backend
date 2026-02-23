import { pgTable, uuid, text, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { userRoleEnum, subscriptionPlanEnum } from "./enums.js";
import { contractors } from "./contractors.js";
import { clients } from "./clients.js";
import { projects } from "./projects.js";
import { broadcasts } from "./broadcasts.js";

export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  role: userRoleEnum("role").notNull().default("client"),
  firstName: text("first_name"),
  lastName: text("last_name"),
  plan: subscriptionPlanEnum("plan").default("free"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const profilesRelations = relations(profiles, ({ one, many }) => ({
  contractor: one(contractors, {
    fields: [profiles.id],
    references: [contractors.id],
  }),
  client: one(clients, {
    fields: [profiles.id],
    references: [clients.id],
  }),
  projectsAsClient: many(projects, { relationName: "clientProjects" }),
  projectsAsContractor: many(projects, { relationName: "contractorProjects" }),
  broadcasts: many(broadcasts),
}));