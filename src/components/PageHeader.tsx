import type { ReactNode } from "react";

export function PageHeader({ title, description, children }: { title: string; description?: ReactNode; children?: ReactNode }) {
  return (
    <div className="border-b border-zinc-200 bg-zinc-50">
      <div className="page-container py-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        {description ? <p className="mx-auto mt-2 max-w-2xl muted">{description}</p> : null}
        {children ? <div className="mx-auto mt-6 max-w-xl">{children}</div> : null}
      </div>
    </div>
  );
}
