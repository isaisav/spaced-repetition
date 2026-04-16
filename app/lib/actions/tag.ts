"use server";

import { db } from "@/app/db";
import { card_tag, tag } from "@/app/db/schema";
import { Tag } from "../types";
import { and, DrizzleQueryError, eq } from "drizzle-orm";
import { getUser } from "../getUser";
import { DatabaseError } from "pg";

export async function actionGetTags() {
  const user = await getUser();

  if (!user) return null;

  try {
    return await db
      .select({ id: tag.id, name: tag.name })
      .from(tag)
      .where(eq(tag.user_id, user.id));
  } catch {
    return null;
  }
}

export async function actionCreateTag(tag_name: string, card_id: string) {
  const user = await getUser();

  if (!user) return null;

  try {
    const result = await db
      .insert(tag)
      .values({ name: tag_name, user_id: user.id })
      .returning();

    if (result) {
      const res2 = await actionApplyTagToCard(result[0].id, card_id);

      if (res2) {
        return result[0] as Tag;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export async function actionApplyTagToCard(
  tag_id: string,
  card_id: string,
): Promise<{
  success: boolean;
  error?: string;
}> {
  const user = await getUser();

  if (!user) return { success: false, error: "Not signed in." };

  try {
    const result = await db
      .insert(card_tag)
      .values({ card_id: card_id, tag_id: tag_id });

    if (result.rowCount) {
      return { success: true };
    }
  } catch (error) {
    if (error instanceof DrizzleQueryError) {
      if (error.cause instanceof DatabaseError) {
        if (error.cause.code === "23505") {
          return { success: false, error: "Tag already applied." };
        }
      }
      return { success: false, error: error.message };
    }
  }

  return { success: false };
}

export async function actionRemoveTagFromCard(tag_id: string, card_id: string) {
  const user = await getUser();

  if (!user) return null;

  try {
    const res = await db
      .delete(card_tag)
      .where(and(eq(card_tag.card_id, card_id), eq(card_tag.tag_id, tag_id)));

    if (res) {
      console.log(tag_id, card_id);
      console.log(res);
      return true;
    }
  } catch {
    return null;
  }
}

export async function actionGetCardTags(
  card_id: string,
): Promise<Tag[] | null> {
  const user = await getUser();

  if (!user) return null;

  try {
    const result = await db
      .select({ name: tag.name, id: tag.id })
      .from(card_tag)
      .innerJoin(tag, eq(card_tag.tag_id, tag.id))
      .where(eq(card_tag.card_id, card_id));

    return result;
  } catch {
    return null;
  }
}

export async function actionDeleteTag(tag_id: string) {
  const user = await getUser();

  if (!user) return null;

  try {
    const result = await db.delete(tag).where(eq(tag.id, tag_id));

    if (result.rowCount) {
      return true;
    }

    return null;
  } catch {
    return null;
  }
}
