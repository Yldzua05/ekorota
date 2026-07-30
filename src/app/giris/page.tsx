import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { AuthShell } from "@/components/auth-shell";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ mesaj?: string }>;
}) {
  if (process.env.NODE_ENV === "production") {
    redirect("/");
  }

  const { mesaj } = await searchParams;

  return (
    <AuthShell
      eyebrow="Tekrar hoş geldin"
      title="Rotana kaldığın yerden devam et."
      description="Piyasa görünümüne, yatırımcı profiline ve Sanctu karar hafızana eriş."
      footer={
        <p>
          Henüz hesabın yok mu? <Link href="/kayit">Ücretsiz hesap oluştur</Link>
        </p>
      }
    >
      {mesaj && <p className="auth-notice">{mesaj}</p>}
      <AuthForm mode="login" />
    </AuthShell>
  );
}
