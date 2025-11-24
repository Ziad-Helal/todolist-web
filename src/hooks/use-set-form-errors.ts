import { getErrorDetails, hintError } from "@/lib/utils";
import type { APIError } from "@/types/api-globals";
import type { AxiosError } from "axios";
import { useEffect } from "react";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";

export default function useSetFormErrors<SchemaType extends FieldValues>(
  form: UseFormReturn<SchemaType, any, SchemaType>,
  error: AxiosError<APIError> | null,
  options?: { hintMessage?: boolean; setErrors?: boolean }
) {
  useEffect(() => {
    if (error) {
      if (options?.hintMessage) hintError(error);
      if (options?.setErrors !== false) {
        const details = getErrorDetails(error);
        for (const key in details) {
          const message = typeof details[key] == "string" ? details[key] : details[key].join(". ") + ".";
          form.setError(key as Path<SchemaType>, { message }, { shouldFocus: true });
        }
      }
    }
  }, [error]);
}
