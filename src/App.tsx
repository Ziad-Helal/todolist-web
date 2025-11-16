import { useAxios } from "@/services";
import { ColorThemeProvider } from "@/store";
import { Outlet } from "react-router";

export default function App() {
  useAxios();

  return (
    <ColorThemeProvider>
      <Outlet />
    </ColorThemeProvider>
  );
}
