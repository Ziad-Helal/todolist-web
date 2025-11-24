import { SignIn_Form } from "@/components/forms";
import { General_Section } from "@/components/layouts";
import { routes } from "@/routes";
import { Link } from "react-router";

export default function SignIn_Page() {
  return (
    <General_Section className="sm:max-w-md">
      <SignIn_Form />
      <p className="text-center text-muted-foreground text-sm mt-5">
        Don't have an account?{" "}
        <Link to={routes.signUp} className="underline hover:text-foreground">
          Sign Up
        </Link>
      </p>
    </General_Section>
  );
}
