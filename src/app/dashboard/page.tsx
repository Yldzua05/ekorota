import Link from "next/link";
import { DashboardHeader } from "@/components/dashboard-header";

const marketSummary = [
  { label: "BIST 100", value: "11.248,72", change: "%0,84", positive: true },
  { label: "USD / TRY", value: "40,62", change: "%0,12", positive: true },
  { label: "Gram Altın", value: "4.382,40", change: "%0,31", positive: false },
  { label: "Bitcoin", value: "$116.840", change: "%1,16", positive: true },
];

const developments = [
  {
    time: "10:00",
    title: "İmalat verileri yakından izleniyor",
    copy: "Yeni siparişler ve girdi maliyetleri, günün risk algısında belirleyici olabilir.",
  },
  {
    time: "14:30",
    title: "Küresel veri akışı hızlanıyor",
    copy: "ABD istihdam göstergeleri öncesinde tahvil faizlerinde sınırlı hareketlilik var.",
  },
  {
    time: "Gün boyu",
    title: "Bankacılık hisselerinde ayrışma",
    copy: "Sektör hacmi ortalamanın üzerinde; fiyatlama şirket bazında farklılaşıyor.",
  },
];

const watchlist = [
  { symbol: "THYAO", price: "312,75", change: "+%1,42" },
  { symbol: "ASELS", price: "184,20", change: "+%0,67" },
  { symbol: "XAU/USD", price: "3.298,40", change: "−%0,28" },
];

const briefPoints = [
  {
    title: "ABD tahvil faizleri geriliyor.",
    copy: "Teknoloji hisseleri için olumlu.",
  },
  {
    title: "Bitcoin ETF girişleri güçleniyor.",
    copy: "Risk iştahı artıyor.",
  },
  {
    title: "Altında satış baskısı sürüyor.",
    copy: "Kısa vadeli momentum zayıf.",
  },
];

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <DashboardHeader />

      <main className="dashboard-shell dashboard-main dashboard-experience">
        <header className="dashboard-intro" aria-labelledby="dashboard-title">
          <div>
            <span className="dashboard-kicker">Günlük görünüm</span>
            <h1 id="dashboard-title">Piyasalarda Bugün</h1>
            <p>Günün fiyatlamasını etkileyen başlıklar, sakin ve anlaşılır bir görünümde.</p>
          </div>
          <time dateTime="2026-08-01">1 Ağustos 2026, Cumartesi</time>
        </header>

        <section className="dashboard-focus" aria-labelledby="brief-title">
          <div className="dashboard-focus-meta">
            <span>Morning Brief</span>
            <time dateTime="2026-08-01T08:45:00+03:00">1 Ağustos · 08:45</time>
          </div>

          <div className="dashboard-focus-body">
            <div className="dashboard-focus-lead">
              <span>Bugünün odağı</span>
              <h2 id="brief-title">Bugün Bilmen Gereken 3 Şey</h2>
              <p>Veri akışı büyüme hisselerini destekliyor; piyasa geneline yayılan güçlü bir teyit henüz yok.</p>
            </div>

            <ol className="dashboard-focus-points">
              {briefPoints.map((item, index) => (
                <li key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="dashboard-ai" aria-labelledby="ai-title">
            <div className="dashboard-ai-label">
              <span>AI karar desteği</span>
              <i aria-hidden="true" />
            </div>
            <div className="dashboard-ai-context">
              <span>Profil bağlamı</span>
              <strong>Bugün benim için ne önemli?</strong>
            </div>
            <div className="dashboard-ai-copy">
              <span>Ana karar cümlesi</span>
              <h2 id="ai-title">Bugünün ana teması büyüme hisseleri.</h2>
              <p>Savunmacı sektörlerde momentum zayıf; yeni pozisyonlarda hacim teyidini bekleyin.</p>
            </div>
            <div className="dashboard-ai-principle">
              <span>Dikkat</span>
              <p>Hareketin büyüklüğünden önce, hareketi destekleyen katılımı izleyin.</p>
              <small>Piyasa genişliği · Hacim analizi</small>
            </div>
          </aside>
        </section>

        <section className="dashboard-workspace" aria-label="Günlük karar çalışma alanı">
          <section className="dashboard-workspace-section dashboard-workspace-watchlist" aria-labelledby="watchlist-title">
            <div className="dashboard-section-heading">
              <div>
                <span>Takip</span>
                <h2 id="watchlist-title">İzleme Listesi</h2>
              </div>
              <button className="dashboard-subtle-button" type="button" disabled>Düzenle</button>
            </div>
            <div className="dashboard-watchlist-table">
              {watchlist.map((item) => (
                <div key={item.symbol}>
                  <strong>{item.symbol}</strong>
                  <span>{item.price}</span>
                  <span className={item.change.startsWith("+") ? "is-positive" : "is-negative"}>{item.change}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="dashboard-workspace-section dashboard-workspace-agenda" aria-labelledby="agenda-title">
            <div className="dashboard-section-heading">
              <div>
                <span>Makro ajanda</span>
                <h2 id="agenda-title">Bugünün Takvimi</h2>
              </div>
              <span className="dashboard-count">03 gelişme</span>
            </div>
            <div className="dashboard-agenda-list">
              {developments.map((item) => (
                <article key={item.title}>
                  <time>{item.time}</time>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="dashboard-workspace-section dashboard-workspace-market" aria-labelledby="market-title">
            <div className="dashboard-section-heading dashboard-market-heading">
              <div>
                <span>Piyasalar</span>
                <h2 id="market-title">Piyasa Özeti</h2>
              </div>
              <span className="dashboard-status"><i /> Açık</span>
            </div>
            <div className="dashboard-market-strip">
              {marketSummary.map((item) => (
                <div key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                  <span className={item.positive ? "is-positive" : "is-negative"}>
                    {item.positive ? "+" : "−"}{item.change}
                  </span>
                </div>
              ))}
            </div>
            <a className="dashboard-text-link" href="/piyasalar">Tüm piyasaları incele <span>→</span></a>
          </section>

          <section className="dashboard-workspace-auxiliary" aria-label="Kişisel durum">
            <div className="dashboard-personal-heading">
              <span>Kişisel durum</span>
            </div>
            <div className="dashboard-personal-grid">
              <section className="dashboard-auxiliary-section" aria-labelledby="profile-title">
                <div className="dashboard-section-heading">
                  <div>
                    <span>Profil</span>
                    <h2 id="profile-title">Yatırımcı Profili</h2>
                  </div>
                </div>
                <div className="profile-state">
                  <span className="profile-state-mark">—</span>
                  <div>
                    <strong>Profilin henüz tamamlanmadı</strong>
                    <p>Karar alışkanlıklarını tanımak için kısa testi tamamla.</p>
                  </div>
                </div>
                <Link className="dashboard-action" href="/yatirimci-testi" style={{ display: "block" }}>
                  Yatırımcı testini başlat
                </Link>
              </section>

              <section className="dashboard-auxiliary-section dashboard-auxiliary-sanctu" aria-labelledby="sanctu-title">
                <div className="dashboard-section-heading">
                  <div>
                    <span>Karar disiplini</span>
                    <h2 id="sanctu-title">Karar Alanı</h2>
                  </div>
                  <span className="dashboard-status dashboard-status--quiet"><i /> Hazır</span>
                </div>
                <p>Bugün için açık karar uyarın bulunmuyor.</p>
                <dl className="sanctu-metrics">
                  <div><dt>Aktif tez</dt><dd>4</dd></div>
                  <div><dt>Bu hafta not</dt><dd>7</dd></div>
                  <div><dt>Plan uyumu</dt><dd>%86</dd></div>
                </dl>
                <button className="dashboard-subtle-button dashboard-subtle-button--left" type="button" disabled>Sanctu’yu aç</button>
              </section>
            </div>
          </section>
        </section>

        <footer className="dashboard-footer">
          <span>Veriler temsilidir ve yatırım tavsiyesi değildir.</span>
          <span>Son güncelleme 08:45</span>
        </footer>
      </main>
    </div>
  );
}
