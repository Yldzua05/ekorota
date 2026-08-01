import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { ThemeToggle } from "@/components/theme-toggle";

const navigation = [
  { label: "Günlük Görünüm", href: "/dashboard", active: true },
  { label: "Piyasalar", href: "/piyasalar" },
  { label: "Yatırımcı Testi", href: "/yatirimci-testi" },
];

export function DashboardHeader() {
  return (
    <header className="dashboard-header">
      <div className="dashboard-header-inner">
        <Link className="dashboard-brand" href="/" aria-label="EkoRota landing sayfası">
          <BrandMark />
          <span>EkoRota</span>
        </Link>

        <nav className="dashboard-nav" aria-label="Ana navigasyon">
          {navigation.map((item) => (
            <Link
              className={item.active ? "is-active" : ""}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="dashboard-header-tools">
          <span className="beta-label">Kapalı Beta</span>
          <ThemeToggle className="dashboard-theme-toggle" />
          <span className="dashboard-profile" aria-label="Profil alanı, yakında">
            <span className="dashboard-avatar">BY</span>
            <span className="dashboard-profile-copy"><strong>Burak</strong><small>Profil</small></span>
            <i aria-hidden="true" />
          </span>
        </div>
      </div>
    </header>
  );
}
