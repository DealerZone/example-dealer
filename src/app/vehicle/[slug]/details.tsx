import type { DZTypes } from "@dealerzone/libs";
import {
  AdjustmentsHorizontalIcon,
  ArrowsUpDownIcon,
  BoltIcon,
  CalendarIcon,
  ClockIcon,
  Cog6ToothIcon,
  CubeIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  FireIcon,
  SparklesIcon,
  SwatchIcon,
  TruckIcon,
} from "@heroicons/react/24/outline";
import { formatMileage, formatPrice } from "@/lib/format";
import { SpecList } from "./spec-list";

export default function Details({ vehicle }: { vehicle: DZTypes.Vehicle }) {
  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Vehicle Details
      </h2>
      <SpecList
        className="lg:grid-cols-3"
        items={[
          { label: "Year", value: vehicle.year, icon: CalendarIcon },
          { label: "Make / Model", value: `${vehicle.make} ${vehicle.model}`, icon: TruckIcon },
          { label: "Body Style", value: vehicle.body, icon: CubeIcon },
          { label: "Exterior Color", value: vehicle.exterior_color, icon: SwatchIcon },
          { label: "Fuel Type", value: vehicle.fuel_type, icon: FireIcon },
          { label: "Engine", value: vehicle.engine, icon: Cog6ToothIcon },
          { label: "Displacement", value: vehicle.engine_displacement, icon: BoltIcon },
          { label: "Title Status", value: vehicle.title_status, icon: DocumentTextIcon },
          { label: "Mileage", value: formatMileage(vehicle.mileage), icon: ClockIcon },
          { label: "Transmission", value: vehicle.transmission, icon: AdjustmentsHorizontalIcon },
          { label: "Drivetrain", value: vehicle.drivetrain, icon: ArrowsUpDownIcon },
          { label: "Interior Color", value: vehicle.interior_color, icon: SparklesIcon },
          { label: "MSRP", value: formatPrice(vehicle.msrp), icon: CurrencyDollarIcon },
        ]}
      />
    </div>
  );
}
