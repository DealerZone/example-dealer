'use server'

import { DZServer, type DZTypes } from "@dealerzone/libs"
import { formString } from "@/lib/forms"

export async function submitInquiryForm(
  _prevState: DZTypes.SubmissionResponse | null,
  formData: FormData,
): Promise<DZTypes.SubmissionResponse> {
  return DZServer.submitInquiry(formString(formData, "slug"), {
    name: formString(formData, "name"),
    email: formString(formData, "email"),
    phone: formString(formData, "phone"),
    offer: formString(formData, "offer"),
    message: formString(formData, "message"),
    how: "website",
  });
}
