import { AuthForm } from "@/components/auth-form";
import { AuthShell } from "@/components/auth-shell";

export default function ResetPasswordPage() {
  return (
    <AuthShell
      eyebrow="Yeni şifre"
      title="Hesabını yeniden güvenceye al."
      description="Yeni şifren en az 8 karakter olmalı. Daha önce kullanmadığın güçlü bir şifre seç."
    >
      <AuthForm mode="reset" />
    </AuthShell>
  );
}
