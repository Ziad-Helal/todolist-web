import { SignUp_Form } from "@/components/forms";
import { General_Section } from "@/components/layouts";
import { routes } from "@/routes";
import { Link } from "react-router";

export default function SignUp_Page() {
  return (
    <General_Section className="sm:max-w-md">
      <SignUp_Form />
      <p className="text-center text-muted-foreground text-sm mt-5">
        Already have an account?{" "}
        <Link to={routes.signIn} className="underline hover:text-foreground">
          Sign In
        </Link>
      </p>
    </General_Section>
  );
}
