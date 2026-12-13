import Image from "next/image";
import Link from "next/link";
import type { DZTypes } from "@dealerzone/libs";
import { formatMileage, formatPrice } from "@/lib/format";
import { VehicleStatusBadge } from "./VehicleStatusBadge";

export function VehicleCard({ vehicle }: { vehicle: DZTypes.Vehicle }) {
  const price = vehicle.is_sold ? null : formatPrice(vehicle.price);
  const previousPrice = price ? formatPrice(vehicle.price_previous) : null;
  const details = [formatMileage(vehicle.mileage), vehicle.location?.name].filter(Boolean).join(" · ");

  return (
    <Link href={`/vehicle/${vehicle.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-zinc-100">
        <Image
          src={vehicle.main_image.medium}
          alt={vehicle.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-opacity group-hover:opacity-90"
        />
        <div className="absolute left-2 top-2">
          <VehicleStatusBadge vehicle={vehicle} />
        </div>
      </div>

      <div className="mt-3">
        <h3 className="text-sm font-semibold leading-snug line-clamp-2 group-hover:underline">{vehicle.name}</h3>
        {details ? <p className="mt-1 text-xs muted">{details}</p> : null}
        {price ? (
          <p className="mt-2 font-semibold">
            {price}
            {previousPrice ? <span className="ml-2 text-xs font-normal muted line-through">{previousPrice}</span> : null}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
