"use server";

import { db } from "@/app/db";
import { card, card_state, collection, deck, reviews } from "@/app/db/schema";
import { lte, eq, and } from "drizzle-orm";
import { updateSM2 } from "../updateSM2";
import { SuperMemoGrade } from "../types";

export async function actionGetCardsForReview(
  deck_id: string,
  user_id: string,
) {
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
    .select({ id: card.id, front: card.front, back: card.back })
    .from(card)
    .innerJoin(card_state, eq(card_state.card_id, card.id))
    .where(
      and(lte(card_state.next_review, new Date()), eq(card.deck_id, deck_id)),
    );

  return { success: true, data: cards };
}

export async function actionReviewCard(card_id: string, grade: SuperMemoGrade) {
  const [state] = await db
    .select()
    .from(card_state)
    .where(eq(card_state.card_id, card_id));

  if (!state) return;

  const newState = updateSM2(
    {
      ease_factor: state.ease_factor,
      interval: state.interval,
      repetition: state.repetitions,
    },
    grade,
  );

  await db
    .update(card_state)
    .set({
      ease_factor: newState.ease_factor,
      interval: newState.interval,
      repetitions: newState.repetition,
      last_review: new Date(),
      next_review: newState.next_review,
    })
    .where(eq(card_state.card_id, card_id));

  await db.insert(reviews).values({
    card_id: card_id,
    quality: grade,
    review_time: new Date(),
  });
}
