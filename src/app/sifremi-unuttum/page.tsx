import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { AuthShell } from "@/components/auth-shell";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="Hesap kurtarma"
      title="Şifreni birlikte yenileyelim."
      description="Hesabına bağlı e-posta adresini yaz. Sana güvenli bir yenileme bağlantısı gönderelim."
      footer={
        <p>
          Şifreni hatırladın mı? <Link href="/giris">Giriş ekranına dön</Link>
        </p>
      }
    >
      <AuthForm mode="forgot" />
    </AuthShell>
  );
}
