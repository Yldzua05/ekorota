"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export type AuthState = {
  message?: string;
  error?: string;
};

function value(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function login(
  _state: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = value(formData, "email");
  const password = value(formData, "password");

  if (!validEmail(email) || !password) {
    return { error: "E-posta adresini ve şifreni kontrol et." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: "E-posta adresi veya şifre hatalı." };
  }

  redirect("/hesap");
}

export async function signup(
  _state: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const name = value(formData, "name");
  const email = value(formData, "email");
  const password = value(formData, "password");

  if (name.length < 2) {
    return { error: "Adın en az 2 karakter olmalı." };
  }
  if (!validEmail(email)) {
    return { error: "Geçerli bir e-posta adresi yaz." };
  }
  if (password.length < 8) {
    return { error: "Şifren en az 8 karakter olmalı." };
  }

  const origin = (await headers()).get("origin") ?? "https://ekorota.com";
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=/hesap`,
      data: { full_name: name },
    },
  });

  if (error) {
    return {
      error:
        error.message.toLowerCase().includes("registered")
          ? "Bu e-posta adresiyle daha önce hesap açılmış."
          : "Hesap oluşturulamadı. Lütfen tekrar dene.",
    };
  }

  return {
    message:
      "Doğrulama bağlantısını e-posta adresine gönderdik. Gelen kutunu kontrol et.",
  };
}

export async function requestPasswordReset(
  _state: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = value(formData, "email");
  if (!validEmail(email)) {
    return { error: "Geçerli bir e-posta adresi yaz." };
  }

  const origin = (await headers()).get("origin") ?? "https://ekorota.com";
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/callback?next=/sifre-yenile`,
  });

  if (error) {
    return { error: "Bağlantı gönderilemedi. Lütfen tekrar dene." };
  }

  return {
    message:
      "Şifre yenileme bağlantısını gönderdik. Gelen kutunu ve spam klasörünü kontrol et.",
  };
}

export async function updatePassword(
  _state: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const password = value(formData, "password");
  const confirmation = value(formData, "confirmation");

  if (password.length < 8) {
    return { error: "Yeni şifren en az 8 karakter olmalı." };
  }
  if (password !== confirmation) {
    return { error: "Yazdığın şifreler birbiriyle eşleşmiyor." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    return { error: "Şifre güncellenemedi. Bağlantıyı yeniden iste." };
  }

  redirect("/hesap?mesaj=Şifren başarıyla güncellendi.");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
