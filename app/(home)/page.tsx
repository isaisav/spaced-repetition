import Link from "next/link";

export default function Home() {
  return (
    <div className="hllo">
      <p>hello app/page</p>
      <Link href={"signin"}>Sign in</Link>
      <br />
      <Link href={"signup"}>Sign up</Link>
      <br />
      <Link href={"signout"}>Sign out</Link>
    </div>
  );
}
