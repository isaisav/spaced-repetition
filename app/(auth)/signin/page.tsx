import { Signin } from "@/app/components/auth/Signin";
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function page() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.user) {
    redirect("/");
  }

  return (
    <div className="h-screen w-full flex flex-col gap-4 justify-center items-center">
      <h1 className="text-3xl">Sign in</h1>
      <div className="min-w-1/5 h-fit bg-slate-300 rounded-md">
        <div className="p-8">
          <Signin />
        </div>
      </div>
    </div>
  );
}
