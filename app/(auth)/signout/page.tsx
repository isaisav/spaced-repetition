"use client";

import { authClient } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function page() {
  const router = useRouter();
  const user = authClient.useSession();

  useEffect(() => {
    if (user.data?.user) {
      authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push("/");
          },
        },
      });
    } else {
      router.push("/");
    }
  }, [user.data?.user, router]);

  return <p>Signing out...</p>;
}
