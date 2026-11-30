import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Enjoyful Life",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fdfaff] px-6 text-center text-[var(--color-brand-onyx)]">
      <div className="max-w-lg">
        <p className="editorial-label text-xs tracking-[0.24em] text-black/50">404 error</p>
        <h1 className="editorial-section-heading mt-4 text-4xl sm:text-6xl">Page not found</h1>
        <p className="editorial-body mt-5 text-base leading-relaxed text-black/65">
          The page you requested may have moved or no longer exists.
        </p>
        <Link
          href="/"
          className="editorial-ui mt-8 inline-flex rounded-full bg-[var(--color-brand-onyx)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-85"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
