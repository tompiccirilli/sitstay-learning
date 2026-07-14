import { getListings } from "@/lib/listings";

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export default async function Home() {
  const listings = await getListings();

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">
        Find your next house sit
      </h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        {listings.length} sits available
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map((listing) => (
          <article
            key={listing.id}
            className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={listing.image_url}
              alt={listing.title}
              className="h-40 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="font-medium">{listing.title}</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {listing.location}
              </p>
              <p className="mt-2 text-sm">{listing.description}</p>
              <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                <span>{listing.pet_type}</span>
                <span>
                  {formatDate(listing.start_date)} –{" "}
                  {formatDate(listing.end_date)}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
