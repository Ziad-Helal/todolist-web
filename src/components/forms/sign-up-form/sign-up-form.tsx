import { Form } from "@/components/forms";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";
import { useFormData, type SchemaType } from "./use-form-data";

export default function SignUp_Form() {
  const { form, fields, submit, isSubmitting } = useFormData();

  function onSubmit(data: SchemaType) {
    submit(data);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign Up</CardTitle>
        <CardDescription>Create a new account.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form id="sign-up" form={form} fields={fields} onSubmit={onSubmit} isSubmitting={isSubmitting} submitPhrase="Sign Up" submitButton />
      </CardContent>
    </Card>
  );
}
