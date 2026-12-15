"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn, signUp, type AuthState } from "@/app/actions/auth";

const initialState: AuthState = {};
const inputClass =
  "mt-2 block w-full rounded-md border border-[#d9dfd6] bg-white px-3.5 py-3 text-[15px] text-[#24352a] outline-none transition placeholder:text-[#9a9f98] focus:border-[#52714a] focus:ring-2 focus:ring-[#52714a]/15";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const action = isRegister ? signUp : signIn;
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <div className="w-full max-w-[410px]">
      <BrandLink />
      <h1 className="font-serif text-[36px] leading-[1.13] tracking-[-0.045em] text-[#24352a]">
        {isRegister ? "Set up your space." : "Welcome back."}
      </h1>

      {state.error && (
        <p
          role="alert"
          className="mt-6 rounded-md border border-[#eed3cd] bg-[#fff7f4] px-3.5 py-3 text-sm text-[#9b443a]"
        >
          {state.error}
        </p>
      )}

      <form action={formAction} className="mt-8 space-y-5">
        {isRegister && (
          <label className="block text-[13px] font-medium text-[#485248]">
            Full name
            <input
              className={inputClass}
              type="text"
              name="full_name"
              autoComplete="name"
              maxLength={100}
              placeholder="Your full name"
              required
            />
          </label>
        )}
        <label className="block text-[13px] font-medium text-[#485248]">
          Email address
          <input
            className={inputClass}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="farmer@example.com"
            required
          />
        </label>
        {isRegister && (
          <label className="block text-[13px] font-medium text-[#485248]">
            Phone number
            <input
              className={inputClass}
              type="tel"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
              placeholder="+255 700 000 000"
              required
            />
          </label>
        )}
        <label className="block text-[13px] font-medium text-[#485248]">
          Password
          <input
            className={inputClass}
            type="password"
            name="password"
            autoComplete={isRegister ? "new-password" : "current-password"}
            minLength={isRegister ? 8 : undefined}
            placeholder={isRegister ? "At least 8 characters" : "Your password"}
            required
          />
        </label>
        <button
          className="mt-2 inline-flex w-full items-center justify-center rounded-md bg-[#244a35] px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#305b41] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244a35] disabled:cursor-wait disabled:opacity-70"
          type="submit"
          disabled={pending}
        >
          {pending
            ? "One moment…"
            : isRegister
              ? "Create your account"
              : "Log in"}
          {!pending && <span className="ml-2" aria-hidden="true">→</span>}
        </button>
      </form>

      <p className="mt-7 text-center text-sm text-[#72776f]">
        {isRegister ? "Already have an account?" : "New to Fieldnote?"}{" "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="font-semibold text-[#345d40] underline decoration-[#9bab8d] underline-offset-4 hover:text-[#244a35]"
        >
          {isRegister ? "Log in" : "Register"}
        </Link>
      </p>
    </div>
  );
}

function BrandLink() {
  return (
    <Link href="/" className="mb-12 inline-flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-lg bg-[#244a35] text-[#eff1dc]">
        <SproutMark />
      </span>
      <span className="text-[17px] font-semibold tracking-[-0.04em] text-[#24352a]">
        fieldnote<span className="text-[#66804d]">.</span>
      </span>
    </Link>
  );
}

function SproutMark() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20v-8" />
      <path d="M12 13c-4.3 0-7-2.7-7-7 4.3 0 7 2.7 7 7Z" />
      <path d="M12 10c0-4 2.3-6.5 6-7 0 4.2-2.2 7-6 7Z" />
    </svg>
  );
}
