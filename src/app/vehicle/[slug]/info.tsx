import type { DZTypes } from "@dealerzone/libs"
import { CurrencyDollarIcon, InformationCircleIcon, MapPinIcon, TagIcon } from "@heroicons/react/24/outline"
import { formatPrice } from "@/lib/format"
import { SpecList } from "./spec-list"

export function Info({ vehicle }: { vehicle: DZTypes.Vehicle }) {
  const currentPrice = formatPrice(vehicle.price);
  const previousPrice = formatPrice(vehicle.price_previous);

  const price = currentPrice ? (
    <>
      {previousPrice ? (
        <span className="text-gray-400 line-through text-xs mr-2">{previousPrice}</span>
      ) : null}
      <span className={previousPrice ? 'text-green-600' : ''}>{currentPrice}</span>
    </>
  ) : null;

  return (
    <>
      <SpecList
        className="mt-6"
        items={[
          { label: "Stock Number", value: `#${vehicle.stock_number}`, icon: TagIcon },
          { label: "Price", value: price, icon: CurrencyDollarIcon },
          { label: "Location", value: vehicle.location.name, icon: MapPinIcon },
        ]}
      />

      {vehicle.description?.en ? (
        <div className="mt-6 rounded-xl bg-gray-50 border border-gray-200 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 border-b border-gray-200">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
              <InformationCircleIcon className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
              Seller Notes
            </h2>
          </div>
          <div
            className="p-4 prose prose-sm prose-zinc max-w-none prose-a:text-amber-500"
            dangerouslySetInnerHTML={{ __html: vehicle.description.en }}
          />
        </div>
      ) : null}
    </>
  )
}
