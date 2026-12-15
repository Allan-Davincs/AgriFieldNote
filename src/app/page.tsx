import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Farm work, in good order",
  description:
    "A simple way for farmers to keep track of their products and market inventory.",
};

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="relative isolate flex min-h-screen min-h-[100svh] flex-col overflow-hidden bg-[#17241a] text-white">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/farm-background.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-[#122016]/50" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101b13]/85 via-[#15251a]/55 to-[#15251a]/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101a12]/65 via-transparent to-[#101a12]/25"
        aria-hidden="true"
      />

      <header className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-6 sm:px-10 lg:px-16">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-lg border border-white/25 bg-white/10">
            <Leaf size={18} strokeWidth={1.7} />
          </span>
          <span className="text-[17px] font-semibold tracking-[-0.04em]">
            fieldnote<span className="text-[#d5d69c]">.</span>
          </span>
        </Link>
        <nav aria-label="Account" className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/login"
            className="rounded px-2 py-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="rounded-md border border-white/80 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#20382a] sm:px-5"
          >
            Register
          </Link>
        </nav>
      </header>

      <section className="mx-auto flex w-full max-w-[1440px] flex-1 items-center px-6 pb-20 pt-10 sm:px-10 lg:px-16">
        <div className="max-w-[740px]">
          <h1 className="max-w-[720px] font-serif text-[clamp(48px,8vw,100px)] leading-[0.96] tracking-[-0.055em] text-white">
            Good work
            <br />
            deserves a good record.
          </h1>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href="/register"
              className="inline-flex items-center gap-3 rounded-md bg-[#f2f0dc] px-5 py-3.5 text-sm font-semibold text-[#263a2b] transition-colors hover:bg-white"
            >
              Create your account
              <ArrowRight size={16} strokeWidth={1.8} />
            </Link>
            <Link
              href="/login"
              className="text-sm font-medium text-white/90 underline decoration-white/45 underline-offset-4 transition-colors hover:text-white"
            >
              I already have an account
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
