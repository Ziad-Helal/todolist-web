import { toast } from "sonner";

export function goodHint(message?: string) {
  toast.success(message || "Success!");
}

export function badHint(message?: string) {
  toast.error(message || "Oops!");
}
