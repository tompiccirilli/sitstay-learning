import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto flex items-center justify-between border-t border-zinc-200 px-6 py-6 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
      <span>&copy; {year} SitStay</span>

      <nav className="flex items-center gap-6">
        <Link href="/about" className="hover:underline">
          About
        </Link>
        <Link href="/help" className="hover:underline">
          Help
        </Link>
        <Link href="/terms" className="hover:underline">
          Terms
        </Link>
      </nav>
    </footer>
  );
}
