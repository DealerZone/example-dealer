"use client"

import { useRouter } from "nextjs-toploader/app";
import { useSearchParams } from "next/navigation";
import { useRef, type FormEvent } from "react";
import { DEFAULT_VEHICLE_SORT, sortOptions } from "@/lib/constants";
import { filterSections, type FilterOptions } from "@/lib/inventory-filters";

type FilterFormProps = FilterOptions & {
  id: string;
  autoSubmit?: boolean;
  onSubmitted?: () => void;
};

export function FilterForm({ id, autoSubmit = false, onSubmitted, ...options }: FilterFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const apply = () => {
    const params = new URLSearchParams();
    for (const [key, value] of new FormData(formRef.current!)) {
      if (typeof value === "string" && value.trim() !== "") {
        params.append(key, value.trim());
      }
    }
    router.push(`/inventory?${params}`);
    onSubmitted?.();
  };

  const handleChange = () => {
    if (!autoSubmit) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(apply, 600);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    apply();
  };

  const selected = (key: string) => searchParams.getAll(key);
  const value = (key: string) => searchParams.get(key) ?? "";

  return (
    <form id={id} ref={formRef} key={searchParams.toString()} onChange={handleChange} onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor={`${id}-q`} className="label">Search</label>
        <input id={`${id}-q`} name="q" type="search" defaultValue={value("q")} placeholder="Keyword, VIN, stock #" className="input" />
      </div>

      <div>
        <label htmlFor={`${id}-order`} className="label">Sort by</label>
        <select id={`${id}-order`} name="order" defaultValue={value("order") || DEFAULT_VEHICLE_SORT} className="input">
          {sortOptions.map((option) => <option key={option.key} value={option.key}>{option.name}</option>)}
        </select>
      </div>

      {options.locations.length > 1 ? (
        <div>
          <label htmlFor={`${id}-location`} className="label">Location</label>
          <select id={`${id}-location`} name="location" defaultValue={value("location")} className="input">
            <option value="">All locations</option>
            {options.locations.map((location) => <option key={location.slug} value={location.slug}>{location.name}</option>)}
          </select>
        </div>
      ) : null}

      <RangeFields id={id} label="Price" name="price" value={value} />
      <RangeFields id={id} label="Mileage" name="mileage" value={value} />

      {filterSections(options).map((section) => {
        const checked = selected(section.id);

        return (
          <details key={section.id} open={checked.length > 0} className="group border-t border-zinc-200 pt-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium">
              {section.name}
              <span className="muted group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
            </summary>
            <div className="mt-3 space-y-2">
              {section.options.map((option) => (
                <label key={option.value} className="flex items-center gap-2 text-sm muted">
                  <input
                    type="checkbox"
                    name={section.id}
                    value={option.value}
                    defaultChecked={checked.includes(option.value)}
                    className="rounded border-zinc-300 text-amber-500 focus:ring-brand"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </details>
        );
      })}
    </form>
  );
}

function RangeFields({ id, label, name, value }: { id: string; label: string; name: string; value: (key: string) => string }) {
  return (
    <fieldset>
      <legend className="label">{label}</legend>
      <div className="flex gap-2">
        <input aria-label={`Minimum ${label.toLowerCase()}`} id={`${id}-${name}-min`} name={`${name}[min]`} type="number" min={0} inputMode="numeric" defaultValue={value(`${name}[min]`)} placeholder="Min" className="input" />
        <input aria-label={`Maximum ${label.toLowerCase()}`} id={`${id}-${name}-max`} name={`${name}[max]`} type="number" min={0} inputMode="numeric" defaultValue={value(`${name}[max]`)} placeholder="Max" className="input" />
      </div>
    </fieldset>
  );
}
