import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

export function AuthShell({
  eyebrow,
  title,
  description,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <main className="auth-page">
      <section className="auth-story">
        <Link className="brand auth-brand" href="/">
          <BrandMark />
          <span>EkoRota</span>
        </Link>
        <div className="auth-story-copy">
          <span className="auth-kicker">Karar netliği</span>
          <blockquote>
            “Piyasayı takip etmek başka,
            <br />
            kendi rotanda kalmak başka.”
          </blockquote>
          <p>
            Piyasa görünümün, yatırımcı profilin ve Sanctu karar hafızan tek
            hesabın altında seninle kalır.
          </p>
        </div>
        <div className="auth-story-footer">
          <span>Veriye dayalı</span>
          <span>Karar senin</span>
          <span>Gizlilik odaklı</span>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <span className="auth-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="auth-description">{description}</p>
          {children}
          {footer && <div className="auth-footer">{footer}</div>}
        </div>
      </section>
    </main>
  );
}
