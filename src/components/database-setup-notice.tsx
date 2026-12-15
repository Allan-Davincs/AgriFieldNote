import { AlertCircle } from "lucide-react";

export function DatabaseSetupNotice() {
  return (
    <section
      role="alert"
      className="rounded-lg border border-[#eadfc7] bg-[#fcfaf4] p-5 sm:p-6"
    >
      <div className="flex items-start gap-3">
        <AlertCircle
          className="mt-0.5 shrink-0 text-[#98743e]"
          size={19}
          strokeWidth={1.8}
        />
        <div>
          <h2 className="text-[15px] font-semibold text-[#4c442f]">
            Finish connecting your inventory database
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#716a58]">
            Your account is ready, but the Supabase project connected to this
            app does not have the products table yet. In that same project,
            open SQL Editor, run the contents of{" "}
            <code className="rounded bg-[#f1eadb] px-1.5 py-0.5">database.sql</code>,
            then refresh this page.
          </p>
          <p className="mt-2 text-xs leading-5 text-[#89816e]">
            The script creates the table, enables account-level row security,
            and refreshes the API schema cache.
          </p>
        </div>
      </div>
    </section>
  );
}
