import { notFound } from "next/navigation";
import Link from "next/link";
import { getListing } from "@/lib/listings";
import { formatDate } from "@/lib/format";

export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = await getListing(id);

  if (!listing) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Link href="/" className="text-sm text-zinc-500 hover:underline">
        ← Back to all listings
      </Link>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={listing.image_url}
        alt={listing.title}
        className="mt-4 h-64 w-full rounded-xl object-cover"
      />

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">
        {listing.title}
      </h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">
        {listing.location}
      </p>

      <div className="mt-4 flex items-center gap-4 text-sm text-zinc-500">
        <span>{listing.pet_type}</span>
        <span>
          {formatDate(listing.start_date)} – {formatDate(listing.end_date)}
        </span>
      </div>

      <p className="mt-6 text-base">{listing.description}</p>
    </main>
  );
}
