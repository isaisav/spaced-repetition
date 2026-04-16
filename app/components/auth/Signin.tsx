"use client";

import { actionSignIn } from "@/app/lib/actions/user";
import { authClient } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { Input } from "../common/Input";
import { SignInState } from "@/app/lib/types";
import Link from "next/link";
import { Button } from "../common/Button";

const initialState: SignInState = {
  email: "",
  password: "",
};

export function Signin() {
  const [state, formAction, isPending] = useActionState(
    actionSignIn,
    initialState,
  );

  const session = authClient.useSession();
  const router = useRouter();

  useEffect(() => {
    if (state?.success) {
      session.refetch();
      router.push("/");
    }
  }, [state]);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="email">Email</label>
        <Input type="email" name="email" id="email" />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="password">Password</label>
        <Input type="password" name="password" id="password" />
      </div>
      <div className="flex flex-col gap-1">
        <Button
          type="submit"
          value={isPending ? "Loading..." : "Sign Up"}
          disabled={isPending}
          variant="default"
          className="bg-slate-400"
        >
          Sign In
        </Button>
      </div>
      <Link href={"/signup"} className="text-blue-500 underline text-center">Don't have an account?</Link>
    </form>
  );
}
