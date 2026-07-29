import { redirect } from "next/navigation";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { ProfileMenu } from "@/components/profile-menu";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ mesaj?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/giris");

  const { mesaj } = await searchParams;
  const profileName =
    typeof user.user_metadata.full_name === "string"
      ? user.user_metadata.full_name.trim()
      : "";
  const displayName =
    profileName || user.email?.split("@")[0] || "Yatırımcı";
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toLocaleUpperCase("tr-TR") || "ER";

  return (
    <main className="account-page">
      <header className="account-header shell">
        <Link className="brand" href="/">
          <BrandMark />
          <span>EkoRota</span>
        </Link>
        <div className="account-header-actions">
          <ProfileMenu
            displayName={displayName}
            email={user.email ?? ""}
            initials={initials}
          />
        </div>
      </header>
      <section className="account-content shell">
        {mesaj && <p className="auth-notice auth-notice--success">{mesaj}</p>}
        <span className="auth-kicker">Kişisel alanın</span>
        <h1>Merhaba, {displayName}.</h1>
        <p>
          Hesabın hazır. Yatırımcı Testi, kişisel piyasa görünümü ve Sanctu karar
          hafızası sonraki geliştirme adımlarında burada birleşecek.
        </p>
        <div className="account-grid">
          <article>
            <span>01</span>
            <h2>Yatırımcı profilin</h2>
            <p>Risk yaklaşımını ve karar alışkanlıklarını keşfet.</p>
            <button disabled>Yakında</button>
          </article>
          <article>
            <span>02</span>
            <h2>Piyasa görünümün</h2>
            <p>Takip ettiğin varlıkları tek ve sakin bir görünümde izle.</p>
            <Link href="/piyasalar">Piyasaları görüntüle</Link>
          </article>
          <article>
            <span>03</span>
            <h2>Sanctu</h2>
            <p>Yatırım tezlerini ve kişisel karar kurallarını koru.</p>
            <button disabled>Yakında</button>
          </article>
        </div>
      </section>
    </main>
  );
}
