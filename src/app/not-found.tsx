import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-container py-24 text-center">
      <p className="font-semibold text-brand">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="mt-4 muted">Sorry, we couldn&apos;t find the page you&apos;re looking for.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Go back home</Link>
        <Link href="/inventory" className="btn-secondary">View inventory</Link>
      </div>
    </div>
  );
}
