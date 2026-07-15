export type Listing = {
  id: number;
  title: string;
  location: string;
  description: string;
  pet_type: string;
  image_url: string;
  start_date: string;
  end_date: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function getListings(): Promise<Listing[]> {
  const res = await fetch(`${API_URL}/api/listings/`, { cache: "no-store" });

  if (!res.ok) {
    throw new Error(`Failed to fetch listings: ${res.status}`);
  }

  return res.json();
}

export async function getListing(id: string): Promise<Listing | null> {
  const res = await fetch(`${API_URL}/api/listings/${id}/`, {
    cache: "no-store",
  });

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch listing ${id}: ${res.status}`);
  }

  return res.json();
}
