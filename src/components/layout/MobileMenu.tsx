"use client"

import Link from "next/link";
import { Dialog, DialogPanel, CloseButton } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { mainNavigation } from "@/lib/navigation";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="p-2 muted md:hidden" aria-label="Open menu">
        <Bars3Icon className="size-6" aria-hidden="true" />
      </button>

      <Dialog open={open} onClose={setOpen} className="relative z-50 md:hidden">
        <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
        <DialogPanel className="fixed inset-y-0 right-0 w-full max-w-xs bg-white p-6">
          <div className="flex justify-end">
            <CloseButton className="p-2 muted" aria-label="Close menu">
              <XMarkIcon className="size-6" aria-hidden="true" />
            </CloseButton>
          </div>
          <nav className="mt-4 flex flex-col gap-1" aria-label="Mobile">
            {mainNavigation.map((item) => (
              <CloseButton
                key={item.href}
                as={Link}
                href={item.href}
                className="rounded-lg px-3 py-2 text-base font-medium hover:bg-zinc-100"
              >
                {item.name}
              </CloseButton>
            ))}
          </nav>
        </DialogPanel>
      </Dialog>
    </>
  );
}
