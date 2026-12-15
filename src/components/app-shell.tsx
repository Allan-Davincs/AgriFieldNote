import Link from "next/link";
import { LayoutDashboard, Leaf, LogOut, Package2 } from "lucide-react";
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
        <header className="sticky top-0 z-[5] flex h-[60px] items-center justify-between border-b border-[#e7e8df] bg-[#fbfbf7]/95 px-5 backdrop-blur-sm sm:px-8 md:hidden">
          <Link href="/dashboard" className="flex items-center gap-2 text-sm font-semibold">
            <Leaf size={18} className="text-[#345d40]" />
            fieldnote.
          </Link>
          <div className="flex items-center gap-3">
            <form action={signOut}>
              <button
                className="inline-flex items-center gap-2 rounded-md border border-[#e0e3d9] px-3 py-2 text-xs font-medium text-[#596354]"
                aria-label="Sign out"
              >
                <LogOut size={14} /> Exit
              </button>
            </form>
          </div>
        </header>
        <main className="mx-auto max-w-[1180px] px-5 py-8 sm:px-8 sm:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
