import { pgTable, uuid, text, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { profiles } from "./profiles.js";

export const clients = pgTable("clients", {
  id: uuid("id")
    .primaryKey()
    .references(() => profiles.id, { onDelete: "cascade" }),
  companyName: text("company_name"),
  clientType: text("client_type"), // 'Enterprise' or 'SMB'
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const clientsRelations = relations(clients, ({ one }) => ({
  profile: one(profiles, {
    fields: [clients.id],
    references: [profiles.id],
  }),
}));