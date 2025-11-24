import { Field, FieldDescription, FieldError, FieldLabel, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui";
import type { FormField_Props } from "@/types/misc";
import { EyeClosedIcon, EyeIcon } from "lucide-react";
import { useState } from "react";
import type { FieldValues } from "react-hook-form";

interface Password_Field_Props<TData extends FieldValues> extends FormField_Props<TData> {}

export default function Password_Field<TData extends FieldValues>({ fieldState, formState, ...props }: Password_Field_Props<TData>) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Field data-invalid={fieldState.invalid}>
      {props.label && <FieldLabel htmlFor={props.name}>{props.label}</FieldLabel>}
      <InputGroup>
        <InputGroupInput {...props} type={showPassword ? "text" : "password"} />
        <InputGroupAddon align="inline-end">
          <InputGroupButton onClick={() => setShowPassword((prevShow) => !prevShow)}>{showPassword ? <EyeClosedIcon /> : <EyeIcon />}</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      {props.description && <FieldDescription>{props.description}</FieldDescription>}
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  );
}
