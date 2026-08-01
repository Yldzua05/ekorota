"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { AuthProfile } from "@/lib/auth-profile";
import { BrandMark } from "@/components/brand-mark";
import { ProfileMenu } from "@/components/profile-menu";

type AppHeaderProps = {
  profile: AuthProfile | null;
  section?: string;
  variant?: "light" | "dark";
  showDemo?: boolean;
};

const navigation = [
  { href: "/", label: "Ana Sayfa", exact: true },
  { href: "/piyasalar", label: "Piyasalar", exact: true },
  { href: "/yatirimci-testi", label: "Yatırımcı Testi", exact: true },
  { href: "/#yaklasim", label: "Nasıl çalışır" },
];

export function AppHeader({
  profile,
  section,
  variant = "light",
  showDemo = false,
}: AppHeaderProps) {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const menuOpen = openPathname !== null && openPathname === pathname;

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPathname(null);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`app-header app-header--${variant}`}>
        <div className="app-header-inner">
          <div className="app-header-start">
            <button
              className="menu-trigger"
              type="button"
              aria-label="Menüyü aç"
              aria-expanded={menuOpen}
              onClick={() => setOpenPathname(pathname)}
            >
              <span />
              <span />
            </button>

            <Link className="app-brand" href="/" aria-label="EkoRota ana sayfa">
              <BrandMark />
              <span>EkoRota</span>
            </Link>

            {section ? (
              <>
                <span className="header-divider" aria-hidden="true" />
                <span className="header-section">{section}</span>
              </>
            ) : null}
          </div>

          <div className="app-header-actions">
            {showDemo ? <span className="demo-badge">Demo veri</span> : null}
            {profile ? (
              <ProfileMenu {...profile} />
            ) : (
              <Link className="header-login" href="/giris">
                Giriş yap <span aria-hidden="true">↗</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <div
        className={`nav-drawer ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <button
          className="nav-backdrop"
          type="button"
          aria-label="Menüyü kapat"
          onClick={() => setOpenPathname(null)}
        />
        <aside className="nav-panel" aria-label="Ana menü">
          <div className="nav-panel-head">
            <Link className="nav-panel-brand" href="/">
              <BrandMark />
              <span>EkoRota</span>
            </Link>
            <button
              className="nav-close"
              type="button"
              aria-label="Menüyü kapat"
              onClick={() => setOpenPathname(null)}
            >
              ×
            </button>
          </div>

          <nav className="drawer-links">
            {navigation.map((item, index) => {
              const active = item.exact && pathname === item.href;
              return (
                  <Link
                    className={active ? "is-active" : ""}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    key={item.href}
                  >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                  <i aria-hidden="true">↗</i>
                </Link>
              );
            })}
          </nav>

          <div className="nav-panel-foot">
            {profile ? (
              <Link href="/hesap">
                <span className="drawer-avatar">{profile.initials}</span>
                <span>
                  <strong>{profile.displayName}</strong>
                  <small>Hesabımı görüntüle</small>
                </span>
              </Link>
            ) : (
              <Link className="drawer-signin" href="/giris">
                EkoRota&apos;ya giriş yap <span>↗</span>
              </Link>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
