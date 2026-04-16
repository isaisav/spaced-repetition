import { z } from "zod";

export const createUserSchema = z
  .object({
    username: z.string().min(4, {
      error: "Username must be at least 4 characters long.",
    }),
    email: z.email({
      error: "Invalid email.",
    }),
    password: z.string().min(8, {
      error: "Password must be at least 8 characters long.",
    }),
    repeatPassword: z.string().min(8, {
      error: "Password must be at least 8 characters long.",
    }),
  })
  .refine((data) => data.repeatPassword === data.password, {
    error: "Passwords do not match.",
    path: ["repeatPassword"],
  });

export const createCollectionSchema = z.object({
  name: z.string().min(1),
});

export const createDeckSchema = z.object({
  name: z.string().min(1),
  collection_id: z.uuid(),
});
