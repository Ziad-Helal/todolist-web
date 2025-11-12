import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface General_Section_Props {
  children: ReactNode;
  className?: string;
}

export default function General_Section({ children, className }: General_Section_Props) {
  return <section className={cn("container py-1", className)}>{children}</section>;
}
