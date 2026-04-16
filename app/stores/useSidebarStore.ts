import { create } from "zustand";
import { SidebarStore } from "../lib/types";

export const useSidebarStore = create<SidebarStore>((set) => ({
  isOpen: true,

  toggleSidebar: () =>
    set((state) => ({
      isOpen: !state.isOpen,
    })),
}));
