"use server";

import { db } from "@/app/db";
import { deck } from "@/app/db/schema";
import { createDeckSchema } from "../schemas";
import { eq } from "drizzle-orm";
import { getUser } from "../getUser";

export async function actionGetDecks(collection_id: string) {
  const user = await getUser();

  if (!user) return null;

  const decks = await db
    .select()
    .from(deck)
    .where(eq(deck.collection_id, collection_id));

  return decks;
}

export async function actionCreateDeck(
  currState: { name: string } | null,
  formData: FormData,
) {
  let name = formData.get("name") as string;
  const collection_id = formData.get("collection_id") as string;

  const validatedFields = createDeckSchema.safeParse({
    name,
    collection_id,
  });

  if (!validatedFields.success) {
    name = "New Deck";
  }

  const user = await getUser();

  if (!user) return null;

  const newDeck = await db
    .insert(deck)
    .values({ name, collection_id })
    .returning();

  return newDeck[0];
}

export async function actionUpdateDeckName(deck_id: string, new_name: string) {
  const update = await db
    .update(deck)
    .set({ name: new_name })
    .where(eq(deck.id, deck_id));

  if (update.rowCount) {
    return true;
  }
}
