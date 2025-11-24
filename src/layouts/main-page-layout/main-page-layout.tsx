import { Outlet } from "react-router";
import { Main_PageLayout_Header } from "./components";

export default function Main_PageLayout() {
  return (
    <>
      <Main_PageLayout_Header />
      <main className="min-h-[calc(100svh-45px)] flex flex-col justify-center">
        <Outlet />
      </main>
    </>
  );
}
