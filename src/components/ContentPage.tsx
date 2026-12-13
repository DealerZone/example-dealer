import type { ReactNode } from "react";
import { PageHeader } from "./PageHeader";

export function ContentPage({ title, description, children }: { title: string; description?: ReactNode; children: ReactNode }) {
  return (
    <>
      <PageHeader title={title} description={description} />
      <article className="page-container prose prose-zinc max-w-3xl py-12 prose-a:text-amber-700">
        {children}
      </article>
    </>
  );
}
