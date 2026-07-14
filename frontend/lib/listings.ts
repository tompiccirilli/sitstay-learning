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
