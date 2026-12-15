import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, Boxes, CircleDollarSign, PackagePlus } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { DatabaseSetupNotice } from "@/components/database-setup-notice";
import { createClient } from "@/lib/supabase/server";
import { isProductsTableMissing } from "@/lib/supabase/errors";
import type { Product } from "@/lib/types";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Overview" };

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const name =
    (user.user_metadata?.full_name as string | undefined) ||
    user.phone ||
    "Grower";

  const { data, error } = await supabase
    .from("products")
    .select("id, name, category, quantity, unit, unit_cost, low_stock_threshold, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Could not load inventory:", error.message);
    if (isProductsTableMissing(error)) {
      return (
        <AppShell active="dashboard" name={name}>
          <DatabaseSetupNotice />
        </AppShell>
      );
    }
    throw new Error("Could not load your inventory. Please try again.");
  }

  const products = (data ?? []) as Product[];
  const totalUnits = products.reduce(
    (sum, product) => sum + Number(product.quantity),
    0,
  );
  const estimatedValue = products.reduce(
    (sum, product) =>
      sum + Number(product.quantity) * Number(product.unit_cost),
    0,
  );
  const lowStock = products.filter(
    (product) => Number(product.quantity) <= Number(product.low_stock_threshold),
  );
  return (
    <AppShell active="dashboard" name={name}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="font-serif text-[32px] leading-tight tracking-[-0.045em] text-[#263b2d]">
            Good morning, {name}.
          </h1>
        </div>
        <Link
          href="/products#add-product"
          className="inline-flex items-center gap-2 rounded-md bg-[#244a35] px-4 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#305b41]"
        >
          <PackagePlus size={16} strokeWidth={1.8} />
          Add a product
        </Link>
      </div>

      <section
        aria-label="Inventory summary"
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
      >
        <SummaryCard
          label="Products"
          value={String(products.length)}
          icon={<Boxes size={17} strokeWidth={1.7} />}
        />
        <SummaryCard
          label="Stock on hand"
          value={formatQuantity(totalUnits)}
          icon={<PackagePlus size={17} strokeWidth={1.7} />}
        />
        <SummaryCard
          label="Estimated value"
          value={formatMoney(estimatedValue)}
          icon={<CircleDollarSign size={17} strokeWidth={1.7} />}
        />
        <SummaryCard
          label="Running low"
          value={String(lowStock.length)}
          icon={<AlertCircle size={17} strokeWidth={1.7} />}
          warning={lowStock.length > 0}
        />
      </section>

      <section className="mt-8 overflow-hidden rounded-lg border border-[#e5e7dd] bg-white">
        <div className="flex items-center justify-between border-b border-[#eceee6] px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-[14px] font-semibold text-[#344235]">Low stock</h2>
          </div>
          <Link
            href="/products"
            className="text-[12px] font-semibold text-[#426444] hover:text-[#244a35]"
          >
            View products <span aria-hidden="true">→</span>
          </Link>
        </div>

        {lowStock.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <span className="mx-auto grid size-10 place-items-center rounded-full bg-[#eef2e9] text-[#52714a]">
              <Boxes size={18} strokeWidth={1.7} />
            </span>
            <p className="mt-3 text-sm font-medium text-[#455244]">All stock levels are healthy.</p>
          </div>
        ) : (
          <div className="divide-y divide-[#eff0eb]">
            {lowStock.slice(0, 6).map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-[#344235]">
                    {product.name}
                  </p>
                  <p className="mt-1 text-[11px] text-[#8a8e84]">
                    {product.category}
                  </p>
                </div>
                <span className="shrink-0 rounded-sm bg-[#f7f0e2] px-2.5 py-1.5 text-[11px] font-semibold text-[#85632e]">
                  {formatQuantity(Number(product.quantity))} {product.unit} left
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </AppShell>
  );
}

function SummaryCard({
  label,
  value,
  icon,
  warning = false,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  warning?: boolean;
}) {
  return (
    <article
      className={`rounded-lg border p-5 ${
        warning
          ? "border-[#eadfc7] bg-[#fcfaf4]"
          : "border-[#e5e7dd] bg-white"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-medium text-[#80867b]">{label}</p>
        <span className={warning ? "text-[#98743e]" : "text-[#71806a]"}>{icon}</span>
      </div>
      <p className="mt-5 truncate text-[29px] font-semibold leading-none tracking-[-0.045em] text-[#293d2e]">
        {value}
      </p>
    </article>
  );
}

function formatQuantity(quantity: number) {
  return new Intl.NumberFormat("en", { maximumFractionDigits: 3 }).format(quantity);
}

function formatMoney(value: number) {
  return new Intl.NumberFormat("en", {
    maximumFractionDigits: 2,
  }).format(value);
}
