import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="eyebrow text-bronze">404</p>
      <h1 className="display mt-6 text-6xl md:text-8xl">
        Lost, <span className="italic text-bronze">elegantly.</span>
      </h1>
      <p className="mt-6 max-w-md leading-relaxed text-ink/60">
        The page you are looking for has been retired from the collection —
        or never existed at all.
      </p>
      <Link
        href="/"
        className="eyebrow mt-10 inline-block bg-ink px-9 py-4 text-cream transition-colors hover:bg-bronze"
      >
        Return Home
      </Link>
    </div>
  );
}
