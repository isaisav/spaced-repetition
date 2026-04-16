import { create } from "zustand";
import { DeckStore } from "../lib/types";

export const useDeckStore = create<DeckStore>((set) => ({
  decks: [],

  setDecks: (collection_id, newDecks) =>
    set((state) => {
      const filtered = state.decks.filter(
        (deck) => deck.collection_id !== collection_id,
      );

      return { decks: [...filtered, ...newDecks] };
    }),

  addDeck: (deck) => set((state) => ({ decks: [...state.decks, deck] })),

  updateDeckName: (id, newName) =>
    set((state) => ({
      decks: state.decks.map((d) =>
        d.id === id ? { ...d, name: newName } : d,
      ),
    })),
}));
