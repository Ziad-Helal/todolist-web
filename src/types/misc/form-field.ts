import type { HTMLInputTypeAttribute } from "react";
import type { Path } from "react-hook-form";

export interface FormField<TFieldID> {
  id: Path<TFieldID>;
  type: HTMLInputTypeAttribute;

  // General
  label?: string;
  placeholder?: string;
  description?: string;
  autoFocus?: boolean;
  direction?: "ltr" | "rtl";
  initialValue?: string;
  disabled?: boolean;
}
