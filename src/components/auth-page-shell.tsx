import type { ReactNode } from "react";

export function AuthPageShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative isolate flex min-h-screen min-h-[100svh] items-center justify-center overflow-hidden bg-[#17241a] px-5 py-10">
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
      <div className="absolute inset-0 -z-10 bg-[#132017]/40" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-[#17251a]/45 via-transparent to-[#17251a]/35"
        aria-hidden="true"
      />
      <section className="w-full max-w-[500px] rounded-lg border border-white/75 bg-[#fbfbf7]/95 px-7 py-8 shadow-[0_24px_70px_rgba(12,25,15,0.28)] backdrop-blur-sm sm:px-10 sm:py-10">
        {children}
      </section>
    </main>
  );
}
