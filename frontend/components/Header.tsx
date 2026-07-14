import Link from "next/link";
import { PawPrint } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
      <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
        <PawPrint className="h-6 w-6" />
        SitStay
      </Link>

      <nav className="flex items-center gap-6 text-sm">
          <Link href="/find-a-pet-sitter" className="hover:underline">
            Find a pet sitter
          </Link> 

          <Link href="/find-a-house" className="hover:underline">
            Find a house
          </Link>
      </nav>
    </header>
  );
}
