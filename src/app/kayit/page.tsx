import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { AuthShell } from "@/components/auth-shell";

export default function SignupPage() {
  return (
    <AuthShell
      eyebrow="EkoRota’ya katıl"
      title="Kendi rotanı oluşturmaya başla."
      description="Ücretsiz hesabını oluştur. İlk adımda yatırımcı profilini tanımaya başlayacağız."
      footer={
        <p>
          Zaten hesabın var mı? <Link href="/giris">Giriş yap</Link>
        </p>
      }
    >
      <AuthForm mode="signup" />
      <p className="auth-legal">
        Devam ederek kullanım koşullarını ve gizlilik politikasını kabul etmiş
        olursun.
      </p>
    </AuthShell>
  );
}
