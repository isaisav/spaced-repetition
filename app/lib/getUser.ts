import { headers } from "next/headers";
import { auth } from "./auth";

export async function getUser() {
  const user = await auth.api.getSession({
    headers: await headers(),
  });

  return user?.user ?? null;
}
