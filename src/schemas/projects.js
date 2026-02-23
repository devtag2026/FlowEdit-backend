import { pgTable, uuid, text, timestamp, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { projectStatusEnum, projectPlatformEnum } from "./enums.js";
import { profiles } from "./profiles.js";

export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  description: text("description"),
  status: projectStatusEnum("status").notNull().default("submitted"),
  platform: projectPlatformEnum("platform").notNull(),
  progress: integer("progress").default(0),
  clientId: uuid("client_id")
    .notNull()
    .references(() => profiles.id, { onDelete: "cascade" }),
  contractorId: uuid("contractor_id")
    .references(() => profiles.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const projectsRelations = relations(projects, ({ one }) => ({
  client: one(profiles, {
    fields: [projects.clientId],
    references: [profiles.id],
    relationName: "clientProjects",
  }),
  contractor: one(profiles, {
    fields: [projects.contractorId],
    references: [profiles.id],
    relationName: "contractorProjects",
  }),
}));