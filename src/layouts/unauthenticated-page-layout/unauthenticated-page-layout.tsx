import { Outlet } from "react-router";

export default function Unauthenticated_PageLayout() {
  return (
    <main>
      <Outlet />
    </main>
  );
}
