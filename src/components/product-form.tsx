"use client";

import { useActionState } from "react";
import { createProduct, type ProductFormState } from "@/app/actions/products";

const initialState: ProductFormState = {};
const inputClass =
  "mt-1.5 block w-full rounded-md border border-[#dfe2d9] bg-white px-3 py-2.5 text-sm text-[#27342a] outline-none transition focus:border-[#52714a] focus:ring-2 focus:ring-[#52714a]/15";

export function ProductForm() {
  const [state, formAction, pending] = useActionState(
    createProduct,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <p
          role="alert"
          className="rounded-md border border-[#eed3cd] bg-[#fff7f4] px-3 py-2.5 text-sm text-[#9b443a]"
        >
          {state.error}
        </p>
      )}
      {state.success && (
        <p
          role="status"
          className="rounded-md border border-[#d9e3d3] bg-[#eef3e9] px-3 py-2.5 text-sm text-[#36593a]"
        >
          {state.success}
        </p>
      )}
      <label className="block text-[13px] font-medium text-[#51594f]">
        Product name
        <input
          className={inputClass}
          name="name"
          type="text"
          maxLength={150}
          placeholder="e.g. Heirloom tomatoes"
          required
        />
      </label>
      <label className="block text-[13px] font-medium text-[#51594f]">
        Category
        <input
          className={inputClass}
          name="category"
          type="text"
          maxLength={80}
          placeholder="e.g. Vegetables"
          required
        />
      </label>
      <div className="grid grid-cols-[1fr_110px] gap-3">
        <label className="block text-[13px] font-medium text-[#51594f]">
          Quantity on hand
          <input
            className={inputClass}
            name="quantity"
            type="number"
            min="0"
            max="999999999.999"
            step="0.001"
            placeholder="0"
            required
          />
        </label>
        <label className="block text-[13px] font-medium text-[#51594f]">
          Unit
          <select className={inputClass} name="unit" defaultValue="kg">
            <option value="kg">kg</option>
            <option value="g">g</option>
            <option value="lb">lb</option>
            <option value="tonne">tonne</option>
            <option value="crate">crate</option>
            <option value="bunch">bunch</option>
            <option value="bag">bag</option>
            <option value="piece">piece</option>
          </select>
        </label>
      </div>
      <label className="block text-[13px] font-medium text-[#51594f]">
        Cost per unit
        <input
          className={inputClass}
          name="unit_cost"
          type="number"
          min="0"
          max="9999999999.99"
          step="0.01"
          placeholder="0.00"
          required
        />
      </label>
      <label className="block text-[13px] font-medium text-[#51594f]">
        Low stock alert
        <input
          className={inputClass}
          name="low_stock_threshold"
          type="number"
          min="0"
          max="999999999.999"
          step="0.001"
          defaultValue="10"
          required
        />
      </label>
      <button
        className="mt-1 w-full rounded-md bg-[#244a35] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#305b41] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244a35] disabled:cursor-wait disabled:opacity-70"
        type="submit"
        disabled={pending}
      >
        {pending ? "Adding product…" : "Add product"}
      </button>
    </form>
  );
}
