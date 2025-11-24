import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@/components/ui";
import type { FormField_Props } from "@/types/misc";
import type { FieldValues } from "react-hook-form";

interface Input_Field_Props<TData extends FieldValues> extends FormField_Props<TData> {}

export default function Input_Field<TData extends FieldValues>({ fieldState, formState, ...props }: Input_Field_Props<TData>) {
  return (
    <Field data-invalid={fieldState.invalid}>
      {props.label && <FieldLabel htmlFor={props.name}>{props.label}</FieldLabel>}
      <Input {...props} />
      {props.description && <FieldDescription>{props.description}</FieldDescription>}
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  );
}
