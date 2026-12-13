import type { ComponentType, ReactNode, SVGProps } from "react";

export type SpecItem = {
  label: string;
  value: ReactNode;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export function SpecList({ items, className = "" }: { items: SpecItem[]; className?: string }) {
  const visible = items.filter((item) => item.value);

  return (
    <dl className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${className}`}>
      {visible.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="flex items-center gap-3 p-3 rounded-lg bg-gray-100 border border-gray-200"
        >
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</dt>
            <dd className="text-sm font-semibold text-gray-900 truncate">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
