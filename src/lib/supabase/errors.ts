export function isProductsTableMissing(error: {
  code?: string | null;
  message?: string | null;
}): boolean {
  return (
    error.code === "PGRST205" ||
    error.code === "42P01" ||
    error.message?.includes("public.products") === true
  );
}
