import { ReactNode } from "react";

export function SidebarBody({ children }: { children: ReactNode }) {
  return <div className="grow overflow-auto">{children}</div>;
}
