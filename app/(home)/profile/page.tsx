import { Profile } from "@/app/components/auth/Profile";

export default function Page() {
  return <div className="flex justify-center items-center w-full h-screen">
    <div className="w-72 h-1/2 bg-slate-300 flex flex-col items-center rounded-md pt-4">
      <p className="text-center text-2xl">Profile</p>
      <Profile />
    </div>
  </div>
}
