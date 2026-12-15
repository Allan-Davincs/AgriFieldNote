import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f7f2] px-6 text-center">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#728060]">
          Page not found
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-[-0.04em] text-[#24352a]">
          That page isn&apos;t here.
        </h1>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-md bg-[#244a35] px-4 py-3 text-sm font-semibold text-white hover:bg-[#305b41]"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
