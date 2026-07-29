"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  login,
  requestPasswordReset,
  signup,
  updatePassword,
  type AuthState,
} from "@/app/auth/actions";

type Mode = "login" | "signup" | "forgot" | "reset";

const initialState: AuthState = {};

export function AuthForm({ mode }: { mode: Mode }) {
  const action =
    mode === "login"
      ? login
      : mode === "signup"
        ? signup
        : mode === "forgot"
          ? requestPasswordReset
          : updatePassword;
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form className="auth-form" action={formAction}>
      {mode === "signup" && (
        <label>
          <span>Ad soyad</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Adın ve soyadın"
            required
          />
        </label>
      )}

      {mode !== "reset" && (
        <label>
          <span>E-posta adresi</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="ornek@email.com"
            required
          />
        </label>
      )}

      {(mode === "login" || mode === "signup" || mode === "reset") && (
        <label>
          <span>{mode === "reset" ? "Yeni şifre" : "Şifre"}</span>
          <input
            name="password"
            type="password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            placeholder="En az 8 karakter"
            minLength={8}
            required
          />
        </label>
      )}

      {mode === "reset" && (
        <label>
          <span>Yeni şifreyi tekrar yaz</span>
          <input
            name="confirmation"
            type="password"
            autoComplete="new-password"
            placeholder="Şifreni tekrar yaz"
            minLength={8}
            required
          />
        </label>
      )}

      {mode === "login" && (
        <div className="auth-helper-row">
          <span>Bilgilerin güvenle korunur.</span>
          <Link href="/sifremi-unuttum">Şifremi unuttum</Link>
        </div>
      )}

      {state.error && (
        <p className="auth-notice auth-notice--error" role="alert">
          {state.error}
        </p>
      )}
      {state.message && (
        <p className="auth-notice auth-notice--success" role="status">
          {state.message}
        </p>
      )}

      <button className="auth-submit" type="submit" disabled={pending}>
        {pending
          ? "Lütfen bekle…"
          : mode === "login"
            ? "Giriş yap"
            : mode === "signup"
              ? "Ücretsiz hesap oluştur"
              : mode === "forgot"
                ? "Yenileme bağlantısı gönder"
                : "Şifremi güncelle"}
        <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
