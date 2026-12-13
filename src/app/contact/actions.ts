'use server'

import { DZServer, type DZTypes } from "@dealerzone/libs"
import { formString } from "@/lib/forms"

export async function submitContactForm(
  _prevState: DZTypes.SubmissionResponse | null,
  formData: FormData,
): Promise<DZTypes.SubmissionResponse> {
  return DZServer.submitContact({
    name: formString(formData, "name"),
    email: formString(formData, "email"),
    phone: formString(formData, "phone"),
    message: formString(formData, "message"),
  });
}
