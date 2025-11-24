import { General_Section } from "@/components/layouts";
import { ColorTheme_Toggler, Logo } from "@/components/misc";

export default function Unauthenticated_PageLayout_Header() {
  return (
    <header className="border-b h-11.25">
      <General_Section className="flex justify-between items-center">
        <h1>
          <Logo />
        </h1>
        <ColorTheme_Toggler />
      </General_Section>
    </header>
  );
}
