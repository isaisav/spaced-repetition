import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getDeckNameId(slug: string) {
  const delimiter = slug.at(-36)!;
  const deck_name = slug.slice(0, slug.indexOf(delimiter) - 1);
  const deck_id = slug.slice(slug.indexOf(delimiter));

  return { deck_name, deck_id };
}

export function encodeDeckNameId(deck_name: string, deck_id: string): string {
  return encodeURIComponent(deck_name + "-" + deck_id);
}
