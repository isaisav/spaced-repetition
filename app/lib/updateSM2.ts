import { SuperMemoGrade, SuperMemoCard } from "./types";

/**
 * Applies the SuperMemo 2 (SM-2) algorithm to update an item's learning parameters
 * based on a given recall grade.
 *
 * @param card - The current SuperMemo item containing interval, repetition, and ease factor.
 * @param grade - The grade (0-5) assigned to the recall attempt.
 * @returns The updated SuperMemo item with adjusted interval, repetition, and ease factor.
 */
export function updateSM2(card: SuperMemoCard, grade: SuperMemoGrade) {
  let next_interval: number;
  let next_repetition: number;
  let next_ease_factor: number;

  if (grade >= 3) {
    if (card.repetition === 0) {
      next_interval = 1;
      next_repetition = 1;
    } else if (card.repetition === 1) {
      next_interval = 6;
      next_repetition = 2;
    } else {
      next_interval = Math.round(card.interval * card.ease_factor);
      next_repetition = card.repetition + 1;
    }
  } else {
    next_interval = 1;
    next_repetition = 0;
  }

  next_ease_factor =
    card.ease_factor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));

  if (next_ease_factor < 1.3) next_ease_factor = 1.3;

  const next_review = new Date();
  next_review.setDate(next_review.getDate() + next_interval);

  return {
    interval: next_interval,
    repetition: next_repetition,
    ease_factor: next_ease_factor,
    next_review,
  };
}
