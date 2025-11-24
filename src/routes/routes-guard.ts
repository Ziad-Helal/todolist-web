import { useQuerySubscribe } from "@/hooks";
import { authRoutes, nonAuthRoutes, routes } from "@/routes";
import { badHint } from "@/services";
import { queryKeys, useGetProfile } from "@/store";
import type { User } from "@/types/entities";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";

export function useRoutesGuard() {
  const { isPending: isGettingUser } = useGetProfile();
  const user = useQuerySubscribe<User>([queryKeys.user]);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [firstLoad, setFirstLoad] = useState(true);

  useEffect(() => {
    isGettingUser || routesGuard();
  }, [pathname, user]);

  function routesGuard() {
    if ((user && nonAuthRoutes.includes(pathname)) || (!user && authRoutes.includes(pathname))) {
      navigate(routes.home);
      firstLoad && badHint("You are not authorized to access this page");
    }
    scrollTo({ top: 0, behavior: "smooth" });
    setFirstLoad(false);
  }

  return { isAuthenticatingUser: isGettingUser && firstLoad };
}
