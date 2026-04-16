"use server";

import { createCollectionSchema } from "../schemas";
import { db } from "@/app/db";
import { collection } from "@/app/db/schema";
import { eq } from "drizzle-orm";
import { getUser } from "../getUser";

export async function actionGetCollections() {
  const user = await getUser();

  if (!user) return null;

  const collections = await db
    .select({
      id: collection.id,
      name: collection.name,
    })
    .from(collection)
    .where(eq(collection.user_id, user.id));

  return collections;
}

export async function actionCreateCollection(
  currState: { name: string }[] | null,
  formData: FormData,
) {
  let name = formData.get("name") as string;

  const validatedFields = createCollectionSchema.safeParse({
    name,
  });

  if (!validatedFields.success) {
    name = "New Collection";
  }

  const user = await getUser();

  if (!user) return null;

  const newCollection = await db
    .insert(collection)
    .values({ name, user_id: user.id })
    .returning({ id: collection.id, name: collection.name });

  return newCollection[0];
}
