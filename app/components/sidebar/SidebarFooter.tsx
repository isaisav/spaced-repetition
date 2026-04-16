"use client";

import { authClient } from "@/app/lib/auth-client";
import Link from "next/link";

export function SidebarFooter() {
  const user = authClient.useSession();

  return (
    <Link href={"/profile"}>
      <div className="min-h-16 flex justify-center items-center cursor-pointer">
        <p className="text-xl">{user.data?.user.name}</p>
      </div>
    </Link>
  );
}
