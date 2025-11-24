import { useSetFormErrors } from "@/hooks";
import { useSignUp } from "@/store";
import type { FormField } from "@/types/misc";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

export type SchemaType = z.infer<typeof formSchema>;

const formSchema = z
  .object({
    name: z.string().min(1).max(255),
    email: z.email().max(255),
    password: z.string().min(8).max(255),
    confirmPassword: z.string().min(8).max(255),
  })
  .refine(({ password, confirmPassword }) => password == confirmPassword, { message: "Passwords do not match", path: ["confirmPassword"] });

const defaultValues: SchemaType = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const fields: FormField<SchemaType>[] = [
  { id: "name", type: "text", label: "Name", placeholder: "Your name", autoFocus: true },
  { id: "email", type: "email", label: "Email", placeholder: "you@example.domain" },
  { id: "password", type: "password", label: "Password", placeholder: "••••••••" },
  { id: "confirmPassword", type: "password", label: "Confirm Password", placeholder: "••••••••" },
];

export function useFormData() {
  const { mutateAsync: submit, error, isPending: isSubmitting } = useSignUp();

  const form = useForm<SchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  useSetFormErrors(form, error);

  return { form, formSchema, defaultValues, fields, submit, isSubmitting };
}
