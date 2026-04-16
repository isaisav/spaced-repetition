"use client";

import { actionSaveProfile } from "@/app/lib/actions/user";
import { authClient } from "@/app/lib/auth-client";
import { ProfileState } from "@/app/lib/types";
import { useActionState } from "react";
import { Input } from "../common/Input";
import { Button } from "../common/Button";

const initialState: ProfileState = {
  name: "",
  username: "",
  dateOfBirth: "",
  gender: "",
};
export function Profile() {
  const [state, formAction, isPending] = useActionState(
    actionSaveProfile,
    initialState,
  );

  const session = authClient.useSession();

  if (session.isPending) return <p>Loading session...</p>;
  if (!session.data) return <p>Please log in.</p>;

  // @ts-expect-error
  const defaultDob = session.data.user.dateOfBirth ? new Date(session.data.user.dateOfBirth).toISOString().split("T")[0] : "";
  // @ts-expect-error
  const gender = session.data?.user.gender;

  return (
    <form className="w-11/12 p-4" action={formAction}>
      <div>
        <label htmlFor="username" className="font-bold">Username</label>
        <Input id="username" name="username" defaultValue={session?.data?.user.name} />
      </div>

      <div className="pt-4">
        <label htmlFor="dob" className="font-bold">Date of birth</label>
        <Input id="dob" name="dob" type="date" defaultValue={defaultDob} />
      </div>

      <fieldset className="mt-4">
        <legend className="font-bold">Gender</legend>

        <div className="flex w-fit flex-col">
          <div className="flex gap-2">
            <input id="male" name="gender" value={"male"} type="radio" defaultChecked={gender === "male"} />
            <label htmlFor="male">Male</label>
          </div>
          <div className="flex gap-2">
            <input id="female" name="gender" value={"female"} type="radio" defaultChecked={gender === "female"} />
            <label htmlFor="female">Female</label>
          </div>
        </div>
      </fieldset>

      <div className="flex justify-center mt-8">
        <Button className="w-32 mx-auto text-center bg-slate-400" type="submit" variant={"default"}
          value={isPending ? "Loading..." : "Sign Up"}
          disabled={isPending}
        >Save</Button>
      </div>
    </form>
  )

}
