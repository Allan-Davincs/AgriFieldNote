"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type AuthState = {
  error?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const e164PhonePattern = /^\+[1-9]\d{7,14}$/;

function normalizePhone(value: string): string {
  const phone = value.trim().replace(/[\s()-]/g, "");
  return /^\d{8,15}$/.test(phone) ? `+${phone}` : phone;
}

export async function signIn(
  _previousState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!emailPattern.test(email)) {
    return { error: "Enter a valid email address." };
  }
  if (!password) {
    return { error: "Enter your password." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: "That email and password do not match an account." };
  }

  redirect("/dashboard");
}

export async function signUp(
  _previousState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const fullName = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = normalizePhone(String(formData.get("phone") ?? ""));
  const password = String(formData.get("password") ?? "");

  if (!fullName || fullName.length > 100) {
    return { error: "Enter your full name (up to 100 characters)." };
  }
  if (!emailPattern.test(email)) {
    return { error: "Enter a valid email address." };
  }
  if (!e164PhonePattern.test(phone)) {
    return { error: "Enter a valid phone number with country code." };
  }
  if (password.length < 8) {
    return { error: "Choose a password with at least 8 characters." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, phone_number: phone } },
  });

  if (error) {
    console.error("Supabase sign-up failed:", error.code, error.message);
    if (
      error.code === "over_email_send_rate_limit" ||
      /email.*rate|rate.*email/i.test(error.message)
    ) {
      return {
        error:
          "Supabase has temporarily limited sign-up emails. Turn off Confirm email in Supabase to register without verification, then remove any pending test account or wait before trying again.",
      };
    }
    return { error: error.message };
  }

  if (!data.session) {
    return {
      error:
        "Email confirmation is enabled in Supabase. Turn off Confirm email to register without verification.",
    };
  }

  redirect("/dashboard");
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(`Could not sign out: ${error.message}`);
  }

  redirect("/login");
}
