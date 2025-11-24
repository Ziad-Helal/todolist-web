import { General_Section } from "@/components/layouts";
import { ColorTheme_Toggler, Logo, User_Dropdown } from "@/components/misc";
import { Button } from "@/components/ui";
import { useQuerySubscribe } from "@/hooks";
import { routes } from "@/routes";
import { queryKeys } from "@/store";
import type { User } from "@/types/entities";
import { LogInIcon } from "lucide-react";
import { Link } from "react-router";

export default function Main_PageLayout_Header() {
  const user = useQuerySubscribe<User>([queryKeys.user]);

  return (
    <header className="border-b h-11.25">
      <General_Section className="flex justify-between items-center">
        <h1>
          <Logo />
        </h1>
        <div className="flex items-center gap-1.5">
          <ColorTheme_Toggler />
          {user ? (
            <User_Dropdown name={user.name} email={user.email} />
          ) : (
            <Button variant="secondary" asChild>
              <Link to={routes.signIn}>
                <LogInIcon /> Sign in
              </Link>
            </Button>
          )}
        </div>
      </General_Section>
    </header>
  );
}
