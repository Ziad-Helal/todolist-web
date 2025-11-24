import type { FormField } from "@/types/misc";
import type { ComponentProps } from "react";
import type { ControllerFieldState, ControllerRenderProps, FieldValues, Path, UseFormStateReturn } from "react-hook-form";

export interface FormField_Props<TData extends FieldValues>
  extends Omit<ComponentProps<"input">, "ref" | "id" | "name" | "type" | "value" | "onBlur" | "onChange">,
    FormField<TData>,
    ControllerRenderProps<TData, Path<TData>> {
  fieldState: ControllerFieldState;
  formState: UseFormStateReturn<TData>;
}
