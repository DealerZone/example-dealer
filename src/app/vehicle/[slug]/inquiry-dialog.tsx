"use client"

import { useActionState, useState } from "react";
import { Dialog, DialogPanel, DialogTitle, CloseButton } from "@headlessui/react";
import { EnvelopeIcon, XMarkIcon } from "@heroicons/react/24/outline";
import type { DZTypes } from "@dealerzone/libs";
import { FormField } from "@/components/forms/FormField";
import { submitInquiryForm } from "./actions";

export function InquiryDialog({ vehicle }: { vehicle: DZTypes.Vehicle }) {
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(submitInquiryForm, null);
  const errors = state?.errors;

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn-secondary">
        <EnvelopeIcon className="size-4" aria-hidden="true" />
        Send inquiry
      </button>

      <Dialog open={open} onClose={setOpen} className="relative z-50">
        <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel className="card w-full max-w-lg p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <DialogTitle className="text-lg font-semibold">Ask about this vehicle</DialogTitle>
                <p className="mt-1 text-sm muted">{vehicle.name} · #{vehicle.stock_number}</p>
              </div>
              <CloseButton className="p-1 muted" aria-label="Close">
                <XMarkIcon className="size-5" aria-hidden="true" />
              </CloseButton>
            </div>

            {state?.success ? (
              <div className="mt-6 text-center" role="status">
                <p className="font-semibold">Thanks! Your message was sent.</p>
                <p className="mt-1 text-sm muted">A team member will reach out shortly.</p>
                <CloseButton className="btn-secondary mt-6">Close</CloseButton>
              </div>
            ) : (
              <form action={formAction} className="mt-6 grid gap-4 sm:grid-cols-2">
                <input type="hidden" name="slug" value={vehicle.slug} />
                <FormField label="Name" name="name" autoComplete="name" errors={errors} />
                <FormField label="Email" name="email" type="email" autoComplete="email" errors={errors} />
                <FormField label="Phone" name="phone" type="tel" autoComplete="tel" errors={errors} />
                <FormField label="Your offer (optional)" name="offer" inputMode="numeric" errors={errors} />
                <div className="sm:col-span-2">
                  <FormField label="Message" name="message" multiline errors={errors} />
                </div>
                {state?.message && !errors ? <p className="field-error sm:col-span-2" role="alert">{state.message}</p> : null}
                <button type="submit" disabled={isPending} className="btn-primary sm:col-span-2">
                  {isPending ? "Sending…" : "Send inquiry"}
                </button>
              </form>
            )}
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
