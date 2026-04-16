import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  real,
  jsonb,
  primaryKey,
  unique,
  uniqueIndex,
  date,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { v4 as uuid } from "uuid";

export const genderEnum = pgEnum("gender", ["male", "female"]);

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  dateOfBirth: date(),
  gender: genderEnum(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const collection = pgTable("collection", {
  id: text()
    .$defaultFn(() => uuid())
    .primaryKey(),
  name: text().notNull(),
  user_id: text()
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const deck = pgTable("deck", {
  id: text()
    .$defaultFn(() => uuid())
    .primaryKey(),
  name: text().notNull(),
  collection_id: text()
    .notNull()
    .references(() => collection.id, { onDelete: "cascade" }),
});

export const card = pgTable("card", {
  id: text()
    .$defaultFn(() => uuid())
    .primaryKey(),
  front: jsonb(),
  back: jsonb(),
  created_at: timestamp().defaultNow(),
  updated_at: timestamp()
    .defaultNow()
    .$onUpdate(() => new Date()),
  deck_id: text()
    .notNull()
    .references(() => deck.id, { onDelete: "cascade" }),
});

export const tag = pgTable("tag", {
  id: text()
    .$defaultFn(() => uuid())
    .primaryKey(),
  name: text().notNull().unique(),
  user_id: text()
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const card_tag = pgTable(
  "card_tag",
  {
    card_id: text()
      .notNull()
      .references(() => card.id, { onDelete: "cascade" }),
    tag_id: text()
      .notNull()
      .references(() => tag.id, { onDelete: "cascade" }),
  },
  (table) => [uniqueIndex().on(table.card_id, table.tag_id)],
);

export const card_state = pgTable("card_state", {
  id: text()
    .$defaultFn(() => uuid())
    .primaryKey(),
  ease_factor: real().notNull().default(2.5),
  interval: integer().notNull().default(0),
  repetitions: integer().notNull().default(0),
  last_review: timestamp(),
  next_review: timestamp().defaultNow(),
  card_id: text()
    .notNull()
    .references(() => card.id, { onDelete: "cascade" }),
});

export const reviews = pgTable("reviews", {
  id: text()
    .$defaultFn(() => uuid())
    .primaryKey(),
  review_time: timestamp().default(sql`now()`),
  quality: integer().notNull(),
  card_id: text()
    .notNull()
    .references(() => card.id, { onDelete: "cascade" }),
});

// Trigger to automatically insert default state into card_state, has to be run externally.
//
// CREATE OR REPLACE FUNCTION insert_default_card_state()
// RETURNS TRIGGER AS $$
// BEGIN
//     INSERT INTO card_state (id, card_id)
//     VALUES (uuidv4(), NEW.id);
//     RETURN NEW;
// END;
// $$ LANGUAGE plpgsql;

// CREATE TRIGGER after_insert_card_trigger
// AFTER INSERT ON card
// FOR EACH ROW
// EXECUTE FUNCTION insert_default_card_state();
