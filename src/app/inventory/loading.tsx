export default function Loading() {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading vehicles">
      {Array.from({ length: 6 }, (_, index) => (
        <li key={index}>
          <div className="aspect-[4/3] animate-pulse rounded-lg bg-zinc-200" />
          <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-zinc-200" />
          <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-zinc-200" />
        </li>
      ))}
    </ul>
  );
}
