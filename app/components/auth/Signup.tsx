"use client";

import { actionSignUp } from "@/app/lib/actions/user";
import { SignUpState } from "@/app/lib/types";
import { authClient } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { Input } from "../common/Input";
import { Button } from "../common/Button";
import Link from "next/link";

const initialState: SignUpState = {
  username: "",
  email: "",
};

export function Signup() {
  const [state, formAction, isPending] = useActionState(
    actionSignUp,
    initialState,
  );

  const session = authClient.useSession();
  const router = useRouter();

  useEffect(() => {
    if (state.success) {
      session.refetch();
      router.push("/");
    }
  }, [state]);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="email">Email</label>
        <Input
          type="email"
          name="email"
          id="email"
          className={`${state?.errors?.email ? "input-error" : ""}`}
          defaultValue={state?.email}
        />
        {state?.errors?.email && (
          <p className="text-red-600">{state.errors.email}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="username">Username</label>
        <Input
          type="text"
          name="username"
          id="username"
          defaultValue={state?.username}
          minLength={4}
        />{" "}
        {state?.errors?.username && (
          <p className="text-red-600">{state.errors.username}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="password">Password</label>
        <Input type="password" name="password" id="password" minLength={8} />
        {state?.errors?.password && (
          <p className="text-red-600">{state.errors.password}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="repeatPassword">Repeat password</label>
        <Input
          type="password"
          name="repeatPassword"
          id="repeatPassword"
          minLength={8}
        />
        {state?.errors?.repeatPassword && (
          <p className="text-red-600">
            {state.errors.repeatPassword.join("\n")}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <Button
          type="submit"
          value={isPending ? "Loading..." : "Sign Up"}
          disabled={isPending}
          variant="default"
          className="bg-slate-400"
        >
          Sign Up
        </Button>
        <Link href={"/signin"} className="text-blue-500 underline text-center mt-4">Already have an account?</Link>
      </div>
    </form>
  );
}
