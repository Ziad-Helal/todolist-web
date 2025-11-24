import { Input_Field, Password_Field } from "@/components/form-fields";
import { Button, Field, FieldGroup, Spinner } from "@/components/ui";
import type { FormField } from "@/types/misc";
import { Controller, type FieldValues, type SubmitHandler, type UseFormReturn } from "react-hook-form";

interface Form_Props<TData extends FieldValues> {
  id: string;
  form: UseFormReturn<TData, any, TData>;
  fields: FormField<TData>[];
  onSubmit: SubmitHandler<TData>;
  isSubmitting?: boolean;
  submitButton?: boolean;
  resetButton?: boolean;
  submitPhrase?: string;
  resetPhrase?: string;
}

export default function Form<TData extends FieldValues>({
  id,
  form,
  fields,
  onSubmit,
  isSubmitting,
  submitButton,
  resetButton,
  submitPhrase = "Submit",
  resetPhrase = "Reset",
}: Form_Props<TData>) {
  return (
    <form id={id} onSubmit={form.handleSubmit(onSubmit)} aria-disabled={isSubmitting}>
      <FieldGroup>
        {fields.map((fieldProps) => (
          <Controller
            key={fieldProps.id}
            name={fieldProps.id}
            control={form.control}
            render={({ field, fieldState, formState }) => {
              const inputProps = { "aria-invalid": fieldState.invalid, ...fieldProps, ...field, disabled: isSubmitting || undefined, fieldState, formState };
              return fieldProps.type == "password" ? <Password_Field {...inputProps} /> : <Input_Field {...inputProps} />;
            }}
          />
        ))}
      </FieldGroup>
      {(submitButton || resetButton) && (
        <Field orientation="horizontal" className="justify-end mt-7">
          {resetButton && (
            <Button type="button" variant="outline" onClick={() => form.reset()} disabled={isSubmitting}>
              {resetPhrase}
            </Button>
          )}
          {submitButton && (
            <Button type="submit" form={id} disabled={isSubmitting}>
              {isSubmitting && <Spinner />}
              {submitPhrase}
            </Button>
          )}
        </Field>
      )}
    </form>
  );
}
