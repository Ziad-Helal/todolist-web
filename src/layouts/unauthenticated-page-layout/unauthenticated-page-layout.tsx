import { Outlet } from "react-router";
import { Unauthenticated_PageLayout_Header } from "./components";

export default function Unauthenticated_PageLayout() {
  return (
    <>
      <Unauthenticated_PageLayout_Header />
      <main className="min-h-[calc(100svh-45px)] flex flex-col justify-center">
        <Outlet />
      </main>
    </>
  );
}
