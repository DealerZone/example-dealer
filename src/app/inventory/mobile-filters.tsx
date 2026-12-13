"use client"

import Link from "next/link";
import { useState } from "react";
import { Dialog, DialogPanel, DialogTitle, CloseButton } from "@headlessui/react";
import { AdjustmentsHorizontalIcon, XMarkIcon } from "@heroicons/react/24/outline";
import type { FilterOptions } from "@/lib/inventory-filters";
import { FilterForm } from "./filter-form";

export function MobileFilters(options: FilterOptions) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn-secondary w-full lg:hidden">
        <AdjustmentsHorizontalIcon className="size-5" aria-hidden="true" />
        Filter &amp; sort
      </button>

      <Dialog open={open} onClose={setOpen} className="relative z-50 lg:hidden">
        <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
        <DialogPanel className="fixed inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-2xl bg-white">
          <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
            <DialogTitle className="font-semibold">Filter &amp; sort</DialogTitle>
            <CloseButton className="p-2 muted" aria-label="Close filters">
              <XMarkIcon className="size-6" aria-hidden="true" />
            </CloseButton>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <FilterForm id="mobile-filters" onSubmitted={() => setOpen(false)} {...options} />
          </div>

          <div className="flex gap-3 border-t border-zinc-200 p-4">
            <Link href="/inventory" onClick={() => setOpen(false)} className="btn-secondary flex-1">Clear</Link>
            <button type="submit" form="mobile-filters" className="btn-primary flex-1">Show results</button>
          </div>
        </DialogPanel>
      </Dialog>
    </>
  );
}
