import { MainWrapper } from "../components/MainWrapper";
import { Sidebar } from "../components/sidebar/Sidebar";

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex">
      <Sidebar />
      <MainWrapper>{children}</MainWrapper>
    </div>
  );
}
