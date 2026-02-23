import { pgTable, uuid, text, timestamp, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { broadcastAudienceEnum, broadcastPriorityEnum, broadcastStatusEnum } from "./enums.js";
import { profiles } from "./profiles.js";

export const broadcasts = pgTable("broadcasts", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  audience: broadcastAudienceEnum("audience").notNull(),
  priority: broadcastPriorityEnum("priority").notNull(),
  status: broadcastStatusEnum("status").notNull().default("sent"),
  scheduledFor: timestamp("scheduled_for"),
  sentAt: timestamp("sent_at"),
  views: integer("views").default(0),
  createdBy: uuid("created_by")
    .notNull()
    .references(() => profiles.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const broadcastsRelations = relations(broadcasts, ({ one }) => ({
  creator: one(profiles, {
    fields: [broadcasts.createdBy],
    references: [profiles.id],
  }),
}));