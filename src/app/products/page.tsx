import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, PackageOpen, Trash2 } from "lucide-react";
import { deleteProduct } from "@/app/actions/products";
import { AppShell } from "@/components/app-shell";
import { DatabaseSetupNotice } from "@/components/database-setup-notice";
import { ProductForm } from "@/components/product-form";
import { createClient } from "@/lib/supabase/server";
import { isProductsTableMissing } from "@/lib/supabase/errors";
import type { Product } from "@/lib/types";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Products" };

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ deleted?: string; error?: string }>;
}) {
  const { deleted, error: queryError } = await searchParams;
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
    console.error("Could not load products:", error.message);
    if (isProductsTableMissing(error)) {
      return (
        <AppShell active="products" name={name}>
          <DatabaseSetupNotice />
        </AppShell>
      );
    }
    throw new Error("Could not load your products. Please try again.");
  }

  const products = (data ?? []) as Product[];

  return (
    <AppShell active="products" name={name}>
      <div className="mb-8">
        <h1 className="font-serif text-[32px] leading-tight tracking-[-0.045em] text-[#263b2d]">
          Products
        </h1>
      </div>

      {deleted === "1" && (
        <p
          role="status"
          className="mb-5 rounded-md border border-[#d9e3d3] bg-[#eef3e9] px-4 py-3 text-sm text-[#36593a]"
        >
          Product removed from your inventory.
        </p>
      )}
      {queryError && (
        <p
          role="alert"
          className="mb-5 rounded-md border border-[#eed3cd] bg-[#fff7f4] px-4 py-3 text-sm text-[#9b443a]"
        >
          {queryError === "delete"
            ? "We couldn't remove that product. Please try again."
            : "That product request could not be completed."}
        </p>
      )}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(290px,0.72fr)]">
        <section className="overflow-hidden rounded-lg border border-[#e5e7dd] bg-white">
          {products.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <span className="mx-auto grid size-11 place-items-center rounded-full bg-[#eef2e9] text-[#52714a]">
                <PackageOpen size={19} strokeWidth={1.7} />
              </span>
              <p className="mt-3 text-sm font-medium text-[#455244]">No products yet.</p>
              <Link
                href="#add-product"
                className="mt-4 inline-block text-xs font-semibold text-[#426444] underline underline-offset-4"
              >
                Add a product
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[610px] text-left">
                <thead className="bg-[#fafaf7]">
                  <tr className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#90948a]">
                    <th className="px-5 py-3 font-semibold sm:px-6">Product</th>
                    <th className="px-4 py-3 font-semibold">Quantity</th>
                    <th className="px-4 py-3 font-semibold">Unit cost</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 text-right font-semibold sm:px-6">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eff0eb]">
                  {products.map((product) => {
                    const isLow =
                      Number(product.quantity) <=
                      Number(product.low_stock_threshold);
                    return (
                      <tr key={product.id} className="hover:bg-[#fcfcf9]">
                        <td className="px-5 py-4 sm:px-6">
                          <p className="text-[13px] font-semibold text-[#344235]">
                            {product.name}
                          </p>
                          <p className="mt-1 text-[11px] text-[#8a8e84]">
                            {product.category}
                          </p>
                        </td>
                        <td className="px-4 py-4 text-[12px] text-[#5d655a]">
                          {formatQuantity(Number(product.quantity))} {product.unit}
                        </td>
                        <td className="px-4 py-4 text-[12px] text-[#5d655a]">
                          {formatMoney(Number(product.unit_cost))}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center gap-1 rounded-sm px-2 py-1 text-[10px] font-semibold ${
                              isLow
                                ? "bg-[#f7f0e2] text-[#85632e]"
                                : "bg-[#edf3e9] text-[#426344]"
                            }`}
                          >
                            {isLow ? (
                              <ArrowDownRight size={12} />
                            ) : (
                              <ArrowUpRight size={12} />
                            )}
                            {isLow ? "Low" : "In stock"}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right sm:px-6">
                          <form action={deleteProduct}>
                            <input type="hidden" name="id" value={product.id} />
                            <button
                              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#9a6b63] transition-colors hover:text-[#873b32]"
                              aria-label={`Remove ${product.name}`}
                            >
                              <Trash2 size={13} strokeWidth={1.8} />
                              Remove
                            </button>
                          </form>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section
          id="add-product"
          className="scroll-mt-24 rounded-lg border border-[#e5e7dd] bg-white p-5 sm:p-6"
        >
          <h2 className="font-serif text-[22px] tracking-[-0.035em] text-[#293d2e]">
            Add a product
          </h2>
          <div className="mt-5">
            <ProductForm />
          </div>
        </section>
      </div>
    </AppShell>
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
