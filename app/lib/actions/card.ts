"use server";

import { db } from "@/app/db";
import { card, card_tag, collection, deck, tag } from "@/app/db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { getUser } from "../getUser";

export async function actionGetCards(deck_id: string, user_id: string) {
  if (!user_id) return { success: false, error: "Unathorized." };

  const deck_owner_id = await db
    .select({ user_id: collection.user_id })
    .from(deck)
    .innerJoin(collection, eq(collection.id, deck.collection_id))
    .where(eq(deck.id, deck_id))
    .limit(1);

  if (deck_owner_id.length === 0) {
    return { success: false, error: "Deck not found." };
  }

  if (deck_owner_id[0].user_id !== user_id) {
    return { success: false, error: "Deck not found V2." };
  }

  const cards = await db
    .select({
      id: card.id,
      front: card.front,
      back: card.back,
      appliedTagIds: sql<string[]>`array_agg(${tag.id})`,
    })
    .from(card)
    .leftJoin(card_tag, eq(card.id, card_tag.card_id))
    .leftJoin(tag, eq(tag.id, card_tag.tag_id))
    .where(eq(card.deck_id, deck_id))
    .groupBy(card.id)
    .orderBy(desc(card.updated_at));

  if (cards.length === 0) {
    return { success: true, error: "Deck is empty.", data: [] };
  }

  return { success: true, data: cards };
}

export async function actionCreateCard(deck_id: string) {
  const user = await getUser();

  if (!user) return null;

  const newCard = await db
    .insert(card)
    .values({ deck_id })
    .returning({ id: card.id });

  return newCard[0];
}

export async function actionUpdateCard(
  card_id: string,
  face: "front" | "back",
  value: unknown,
) {
  const user = await getUser();

  if (!user) return null;

  const update =
    face === "front"
      ? await db.update(card).set({ front: value }).where(eq(card.id, card_id))
      : await db.update(card).set({ back: value }).where(eq(card.id, card_id));

  if (update.rowCount) return true;

  return false;
}

export async function actionDeleteCard(card_id: string) {
  const result = await db.delete(card).where(eq(card.id, card_id));

  if (result.rowCount) {
    return true;
  }

  return false;
}
