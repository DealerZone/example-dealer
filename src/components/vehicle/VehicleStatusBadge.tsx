import type { DZTypes } from "@dealerzone/libs";

export function VehicleStatusBadge({ vehicle }: { vehicle: DZTypes.Vehicle }) {
  const status = vehicleStatus(vehicle);

  if (!status) {
    return null;
  }

  return (
    <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${status.className}`}>
      {status.label}
    </span>
  );
}

function vehicleStatus(vehicle: DZTypes.Vehicle) {
  if (vehicle.is_sold) return { label: "Sold", className: "bg-red-600 text-white" };
  if (vehicle.is_on_hold) return { label: "On Hold", className: "bg-amber-500 text-zinc-950" };
  if (vehicle.is_on_sale) return { label: "On Sale", className: "bg-green-600 text-white" };
  if (vehicle.age_days <= 5) return { label: "New Arrival", className: "bg-blue-600 text-white" };
  return null;
}
