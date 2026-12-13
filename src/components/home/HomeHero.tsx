import { MagnifyingGlassIcon } from "@heroicons/react/20/solid";
import { DZServer } from "@dealerzone/libs";

export async function HomeHero() {
  const [makes, dealer] = await Promise.all([
    DZServer.getMakes(),
    DZServer.getDealerInfo(),
  ]);

  return (
    <section className="border-b border-zinc-200 bg-zinc-50">
      <div className="page-container py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Find your next vehicle</h1>
        <p className="mx-auto mt-4 max-w-xl muted">Browse quality cars, trucks, and SUVs from {dealer.name}.</p>

        <form action="/inventory" method="get" className="card mx-auto mt-10 grid max-w-3xl gap-3 p-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-4">
            <label htmlFor="hero-q" className="sr-only">Search</label>
            <input id="hero-q" name="q" type="search" placeholder="Search by keyword, VIN or stock number" className="input" />
          </div>

          <div>
            <label htmlFor="hero-make" className="sr-only">Make</label>
            <select id="hero-make" name="make" className="input">
              <option value="">All makes</option>
              {makes.map((make) => <option key={make.slug} value={make.slug}>{make.name}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="hero-category" className="sr-only">Type</label>
            <select id="hero-category" name="category" className="input">
              <option value="">All types</option>
              {dealer.categories.map((category) => <option key={category.slug} value={category.slug}>{category.name}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="hero-price-max" className="sr-only">Max price</label>
            <input id="hero-price-max" name="price[max]" type="number" min={0} inputMode="numeric" placeholder="Max price" className="input" />
          </div>

          <button type="submit" className="btn-primary">
            <MagnifyingGlassIcon className="size-4" aria-hidden="true" />
            Search
          </button>
        </form>
      </div>
    </section>
  );
}
