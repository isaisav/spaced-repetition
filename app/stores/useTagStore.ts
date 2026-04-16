import { create } from "zustand";
import { TagStore } from "../lib/types";

export const useTagStore = create<TagStore>((set) => ({
  userTagsInitialized: false,
  setUserTagsInitialized: (initialized) =>
    set(() => ({ userTagsInitialized: initialized })),
  tags: [],
  setTags: (tags) => set(() => ({ tags: tags })),
  addTag: (tag) => set((state) => ({ tags: [...state.tags, tag] })),
}));
