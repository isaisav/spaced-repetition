"use client";

import { ReactNode } from "react";
import { useSidebarStore } from "../stores/useSidebarStore";

export function MainWrapper({ children }: { children: ReactNode }) {
  const { isOpen } = useSidebarStore();

  return (
    <div
      className={`grow transition-all duration-100 ${isOpen ? "pl-64" : "pl-14"}`}
    >
      {children}
    </div>
  );
}
