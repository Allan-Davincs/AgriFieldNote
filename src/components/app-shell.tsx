"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Leaf,
  LogOut,
  Menu,
  Package2,
  X,
} from "lucide-react";
import { signOut } from "@/app/actions/auth";

const links = [
  { href: "/dashboard", label: "Overview", key: "dashboard", icon: LayoutDashboard },
  { href: "/products", label: "Products", key: "products", icon: Package2 },
];

export function AppShell({
  children,
  active,
  name,
}: {
  children: React.ReactNode;
  active: "dashboard" | "products";
  name: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-[#f7f7f2] text-[#27342a]">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-[234px] flex-col border-r border-[#e7e8df] bg-[#fbfbf7] md:flex">
        <Link href="/dashboard" className="flex items-center gap-2.5 px-7 py-7">
          <span className="grid size-9 place-items-center rounded-md bg-[#244a35] text-[#eff1dc]">
            <Leaf size={19} strokeWidth={1.7} />
          </span>
          <span className="text-base font-semibold tracking-[-0.04em]">
            fieldnote<span className="text-[#66804d]">.</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="space-y-1 px-3 pt-5">
          {links.map(({ href, label, key, icon: Icon }) => {
            const selected = active === key;
            return (
              <Link
                key={href}
                href={href}
                aria-current={selected ? "page" : undefined}
                className={`flex items-center gap-3 rounded-md px-4 py-3 text-[13px] font-medium transition-colors ${
                  selected
                    ? "bg-[#e9ede4] text-[#244a35]"
                    : "text-[#777d72] hover:bg-[#f1f2eb] hover:text-[#344737]"
                }`}
              >
                <Icon size={17} strokeWidth={1.8} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-[#e7e8df] px-5 py-5">
          <div className="mb-3 flex items-center gap-3 px-2">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e7ebdf] text-xs font-semibold text-[#36563b]">
              {name.charAt(0).toUpperCase()}
            </span>
            <span className="truncate text-[13px] font-medium text-[#495249]">{name}</span>
          </div>
          <form action={signOut}>
            <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-[13px] text-[#777d72] transition-colors hover:bg-[#f1f2eb] hover:text-[#344737]">
              <LogOut size={16} strokeWidth={1.8} />
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <div className="md:pl-[234px]">
        <header className="sticky top-0 z-[30] flex h-[64px] items-center border-b border-[#e7e8df] bg-[#fbfbf7]/95 px-3 backdrop-blur-sm sm:px-8 md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex size-11 items-center justify-center rounded-md text-[#344737] transition-colors active:bg-[#e9ede4]"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <Menu size={22} strokeWidth={1.8} />
          </button>
          <Link href="/dashboard" className="ml-1 flex min-h-11 items-center gap-2 text-sm font-semibold">
            <Leaf size={18} className="text-[#345d40]" />
            fieldnote.
          </Link>
        </header>

        {menuOpen && (
          <div className="fixed inset-0 z-[50] md:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-[#17241a]/35 backdrop-blur-[2px]"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            />
            <aside
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="absolute inset-y-0 left-0 flex w-[min(82vw,300px)] flex-col border-r border-[#dde2d6] bg-[#fbfbf7] shadow-[12px_0_35px_rgba(23,36,26,0.16)]"
            >
              <div className="flex h-[64px] items-center justify-between border-b border-[#e7e8df] px-4">
                <Link
                  href="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center gap-2.5 text-base font-semibold"
                >
                  <span className="grid size-9 place-items-center rounded-md bg-[#244a35] text-[#eff1dc]">
                    <Leaf size={19} strokeWidth={1.7} />
                  </span>
                  fieldnote<span className="-ml-2 text-[#66804d]">.</span>
                </Link>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex size-11 items-center justify-center rounded-md text-[#596354] transition-colors active:bg-[#edf0e7]"
                  aria-label="Close navigation menu"
                >
                  <X size={22} strokeWidth={1.8} />
                </button>
              </div>

              <nav aria-label="Mobile main navigation" className="space-y-1 p-3 pt-5">
                {links.map(({ href, label, key, icon: Icon }) => {
                  const selected = active === key;
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={selected ? "page" : undefined}
                      className={`flex min-h-12 items-center gap-3 rounded-md px-4 text-[14px] font-medium transition-colors active:opacity-80 ${
                        selected
                          ? "bg-[#e9ede4] text-[#244a35]"
                          : "text-[#777d72] active:bg-[#f1f2eb]"
                      }`}
                    >
                      <Icon size={19} strokeWidth={1.8} />
                      {label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto border-t border-[#e7e8df] px-4 pb-[max(20px,env(safe-area-inset-bottom))] pt-4">
                <div className="mb-3 flex min-h-12 items-center gap-3 px-2">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e7ebdf] text-xs font-semibold text-[#36563b]">
                    {name.charAt(0).toUpperCase()}
                  </span>
                  <span className="truncate text-[14px] font-medium text-[#495249]">{name}</span>
                </div>
                <form action={signOut}>
                  <button
                    type="submit"
                    className="flex min-h-12 w-full items-center gap-3 rounded-md px-3 text-[14px] text-[#777d72] transition-colors active:bg-[#f1f2eb] active:text-[#344737]"
                  >
                    <LogOut size={18} strokeWidth={1.8} />
                    Sign out
                  </button>
                </form>
              </div>
            </aside>
          </div>
        )}

        <main className="mx-auto max-w-[1180px] px-5 pb-28 pt-8 sm:px-8 sm:pb-10 sm:pt-10 md:pb-10">
          {children}
        </main>

        <nav
          aria-label="Mobile bottom navigation"
          className="fixed inset-x-0 bottom-0 z-[40] grid h-[calc(64px+env(safe-area-inset-bottom))] grid-cols-2 border-t border-[#dde2d6] bg-[#fbfbf7]/95 px-3 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm md:hidden"
        >
          {links.map(({ href, label, key, icon: Icon }) => {
            const selected = active === key;
            return (
              <Link
                key={href}
                href={href}
                aria-current={selected ? "page" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                  selected ? "text-[#244a35]" : "text-[#7d8377]"
                }`}
              >
                <span
                  className={`grid size-9 place-items-center rounded-full ${
                    selected ? "bg-[#e9ede4]" : ""
                  }`}
                >
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
