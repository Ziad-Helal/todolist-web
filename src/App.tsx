import { Spinner, Toaster } from "@/components/ui";
import { useRoutesGuard } from "@/routes";
import { useAxiosMainConfig } from "@/services";
import { ColorThemeProvider } from "@/store";
import { Outlet } from "react-router";

export default function App() {
  useAxiosMainConfig();
  const { isAuthenticatingUser } = useRoutesGuard();

  return (
    <ColorThemeProvider>
      {isAuthenticatingUser ? (
        <div className="h-svh flex gap-1.5 items-center justify-center">
          <Spinner className="size-6" />
          <span>Authenticating</span>
        </div>
      ) : (
        <Outlet />
      )}
      <Toaster />
    </ColorThemeProvider>
  );
}
