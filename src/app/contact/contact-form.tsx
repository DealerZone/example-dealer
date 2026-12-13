"use client"

import { useActionState } from "react";
import { FormField } from "@/components/forms/FormField";
import { submitContactForm } from "./actions";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, null);
  const errors = state?.errors;

  if (state?.success) {
    return (
      <div className="py-8 text-center" role="status">
        <p className="font-semibold">Thanks for reaching out!</p>
        <p className="mt-1 text-sm muted">A team member will get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2">
      <FormField label="Name" name="name" autoComplete="name" errors={errors} />
      <FormField label="Email" name="email" type="email" autoComplete="email" errors={errors} />
      <div className="sm:col-span-2">
        <FormField label="Phone" name="phone" type="tel" autoComplete="tel" errors={errors} />
      </div>
      <div className="sm:col-span-2">
        <FormField label="Message" name="message" multiline placeholder="How can we help?" errors={errors} />
      </div>
      {state?.message && !errors ? <p className="field-error sm:col-span-2" role="alert">{state.message}</p> : null}
      <button type="submit" disabled={isPending} className="btn-primary sm:col-span-2">
        {isPending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
