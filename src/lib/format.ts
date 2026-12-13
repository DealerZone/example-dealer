import { money } from "@dealerzone/libs/utils";

export function formatPrice(value: string | number | null | undefined): string | null {
  return Number(value) > 0 ? money(String(value), '$US') : null;
}

export function formatMileage(value: string | number | null | undefined): string | null {
  const miles = Number(value);
  return miles > 0 ? `${miles.toLocaleString('en-US')} mi` : null;
}
