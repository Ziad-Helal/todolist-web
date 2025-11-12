import { ColorThemeProvider } from "@/store";
import { Outlet } from "react-router";

export default function App() {
  return (
    <ColorThemeProvider>
      <Outlet />
    </ColorThemeProvider>
  );
}
