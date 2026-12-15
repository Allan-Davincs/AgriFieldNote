"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type ProductFormState = {
  error?: string;
  success?: string;
};

const units = ["kg", "g", "lb", "tonne", "crate", "bunch", "bag", "piece"];

function isNonNegativeNumber(value: string): boolean {
  return value !== "" && Number.isFinite(Number(value)) && Number(value) >= 0;
}

export async function createProduct(
  _previousState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const unit = String(formData.get("unit") ?? "").trim();
  const quantity = String(formData.get("quantity") ?? "").trim();
  const unitCost = String(formData.get("unit_cost") ?? "").trim();
  const threshold = String(formData.get("low_stock_threshold") ?? "").trim();

  if (!name || name.length > 150) {
    return { error: "Product name is required and must be 150 characters or fewer." };
  }
  if (!category || category.length > 80) {
    return { error: "Enter a category (up to 80 characters)." };
  }
  if (!units.includes(unit)) {
    return { error: "Choose a valid unit." };
  }
  if (!isNonNegativeNumber(quantity) || Number(quantity) > 999999999.999) {
    return { error: "Enter a valid quantity greater than or equal to zero." };
  }
  if (!isNonNegativeNumber(unitCost) || Number(unitCost) > 9999999999.99) {
    return { error: "Enter a valid unit cost." };
  }
  if (!isNonNegativeNumber(threshold) || Number(threshold) > 999999999.999) {
    return { error: "Enter a valid low-stock alert quantity." };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { error: "Your session expired. Sign in again to add a product." };
  }

  const { error } = await supabase.from("products").insert({
    user_id: user.id,
    name,
    category,
    unit,
    quantity: Number(quantity),
    unit_cost: Number(unitCost),
    low_stock_threshold: Number(threshold),
  });

  if (error) {
    console.error("Could not save product:", error.message);
    return { error: "The product could not be saved. Check your database setup and try again." };
  }

  revalidatePath("/products");
  revalidatePath("/dashboard");
  return { success: `${name} was added to your inventory.` };
}

export async function deleteProduct(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(id)) {
    redirect("/products?error=invalid");
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { error } = await supabase
    .from("products")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    console.error("Could not delete product:", error.message);
    redirect("/products?error=delete");
  }

  revalidatePath("/products");
  revalidatePath("/dashboard");
  redirect("/products?deleted=1");
}
