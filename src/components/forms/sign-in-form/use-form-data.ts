import { useSignIn } from "@/store";
import type { FormField } from "@/types/misc";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

export type SchemaType = z.infer<typeof formSchema>;

const formSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(255),
});

const defaultValues: SchemaType = {
  email: "admin@todolist.com",
  password: "Admin1@todolist",
};

const fields: FormField<SchemaType>[] = [
  { id: "email", type: "email", label: "Email", placeholder: "Enter your email", autoFocus: true },
  { id: "password", type: "password", label: "Password", placeholder: "••••••••" },
];

export function useFormData() {
  const { mutateAsync: submit, isPending: isSubmitting } = useSignIn();

  const form = useForm<SchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  return { form, formSchema, defaultValues, fields, submit, isSubmitting };
}
