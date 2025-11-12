import { routes } from "@/routes";
import { Link } from "react-router";

export default function Logo() {
  return (
    <Link to={routes.home} className="text-xl font-medium">
      Todo List
    </Link>
  );
}
