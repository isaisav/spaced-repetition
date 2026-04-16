import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/app/db/index";
import * as schema from "@/app/db/schema";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      gender: {
        type: "string",
        required: false,
      },
      dateOfBirth: {
        type: "date",
        required: false
      }
    }
  },
  plugins: [nextCookies()],
});
