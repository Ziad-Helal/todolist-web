import { Form } from "@/components/forms";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";
import { useFormData, type SchemaType } from "./use-form-data";

export default function SignIn_Form() {
  const { form, fields, submit, isSubmitting } = useFormData();

  function onSubmit(data: SchemaType) {
    submit(data);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
        <CardDescription>Sign in to your account.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form id="sign-in" form={form} fields={fields} onSubmit={onSubmit} isSubmitting={isSubmitting} submitPhrase="Sign In" submitButton />
      </CardContent>
    </Card>
  );
}
