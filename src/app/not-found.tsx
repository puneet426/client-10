import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-6 pt-24 text-center">
      <p className="eyebrow text-maroon">404</p>
      <h1 className="font-display mt-4 text-[clamp(2.6rem,6vw,4.6rem)] leading-none">This one&apos;s already gone.</h1>
      <p className="mt-5 max-w-md text-muted">
        The page or property you were looking for isn&apos;t here any more. It may have been sold or rented.
      </p>
      <Link href="/properties" className="mt-8 rounded-full bg-maroon px-7 py-3.5 font-semibold text-paper hover:bg-maroon-deep">
        See what&apos;s available
      </Link>
    </div>
  );
}
