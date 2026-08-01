import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { ThemeToggle } from "@/components/theme-toggle";

const previewSignals = [
  { index: "01", title: "Faizlerde geri çekilme", detail: "Büyüme şirketleri için destekleyici" },
  { index: "02", title: "Teknolojide seçici güç", detail: "Katılım henüz piyasa geneline yayılmadı" },
  { index: "03", title: "Altında temkinli görünüm", detail: "Kısa vadeli momentum zayıf" },
];

const decisionSteps = [
  {
    number: "01",
    label: "Kendini tanı",
    title: "Yatırım karakterini görünür kıl.",
    copy: "Risk algını, zaman ufkunu ve karar alışkanlıklarını tek bir profilde bir araya getir.",
  },
  {
    number: "02",
    label: "Piyasayı sadeleştir",
    title: "Gürültüyü bağlama dönüştür.",
    copy: "Fiyatı tek başına değil; günün teması, risk seviyesi ve önemli gelişmelerle birlikte oku.",
  },
  {
    number: "03",
    label: "Kendi kararını ver",
    title: "Aynı piyasaya kendi rotandan bak.",
    copy: "EkoRota tavsiye vermez. Seçenekleri kendi yatırım karakterine göre değerlendirmen için alan açar.",
  },
];

export default function LandingPage() {
  return (
    <div className="landing-page" id="landing-top">
      <header className="landing-header">
        <div className="landing-shell landing-header-inner">
          <Link className="landing-brand" href="/" aria-label="EkoRota ana sayfa">
            <BrandMark />
            <span>EkoRota</span>
          </Link>

          <nav className="landing-nav" aria-label="Landing navigasyonu">
            <a href="#landing-top" aria-current="page">Ana Sayfa</a>
            <Link href="/yatirimci-testi">Yatırımcı Testi</Link>
            <a href="#yaklasim">Nasıl Çalışır</a>
            <a href="#deneyim">Karar Desteği</a>
            <a href="#guven">Ürün İlkeleri</a>
          </nav>

          <div className="landing-header-actions">
            <Link className="landing-product-link" href="/dashboard">
              Platforma gir
              <span aria-hidden="true">↗</span>
            </Link>
            <ThemeToggle className="landing-theme-toggle" />
          </div>
        </div>
      </header>

      <main>
        <section className="landing-hero landing-shell" aria-labelledby="landing-title">
          <svg
            className="landing-topography"
            viewBox="0 0 1440 820"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <g className="landing-contour-bank landing-contour-bank--left">
              <path d="M-120 92C26 25 207 28 336 96C461 162 523 275 482 372C439 473 305 505 207 584C111 661 49 752-34 858" />
              <path d="M-110 145C24 86 172 76 285 128C394 178 455 269 427 352C397 441 282 474 188 546C96 616 34 700-48 790" />
              <path d="M-92 207C15 158 137 142 231 181C322 219 377 289 359 356C339 426 248 456 165 518C83 580 21 650-62 716" />
              <path d="M-76 276C4 239 93 222 166 247C237 271 283 322 273 371C262 422 197 451 126 499C57 546-3 596-75 638" />
              <path d="M-58 344C-2 319 58 306 108 321C157 336 189 370 184 406C178 444 137 470 85 500C34 530-12 557-67 579" />
              <path d="M16 72C122 103 204 159 240 232C278 307 258 379 194 421C132 461 42 464-45 492" />
            </g>
            <g className="landing-contour-bank landing-contour-bank--right">
              <path d="M1508 62C1365 18 1207 38 1091 111C978 182 925 291 958 391C992 494 1115 548 1216 620C1314 690 1381 769 1468 854" />
              <path d="M1491 129C1363 92 1230 108 1131 167C1034 225 987 311 1011 392C1037 478 1137 522 1230 587C1320 650 1384 716 1465 785" />
              <path d="M1470 202C1368 174 1262 183 1182 228C1105 271 1064 334 1079 397C1096 462 1172 502 1253 555C1331 607 1391 657 1464 709" />
              <path d="M1451 283C1374 263 1296 267 1237 297C1178 328 1146 373 1156 417C1167 464 1224 495 1288 534C1351 572 1402 609 1462 648" />
              <path d="M1434 359C1381 347 1328 349 1288 368C1248 387 1226 416 1232 445C1239 476 1277 499 1322 525C1368 551 1406 575 1451 599" />
              <path d="M1424 86C1335 133 1271 196 1248 267C1224 340 1253 403 1318 437C1382 470 1463 462 1538 475" />
            </g>
          </svg>

          <div className="landing-hero-copy">
            <span className="landing-kicker"><i /> Kişisel yatırım karar platformu</span>
            <h1 id="landing-title">
              <span className="landing-title-line">Piyasa herkese aynı.</span>
              <span className="landing-title-line landing-title-line--accent">Karar herkes için farklı.</span>
            </h1>
            <p>
              EkoRota, piyasa bilgisini yatırım karakterinle buluşturur; ne düşüneceğini değil,
              neye dikkat etmen gerektiğini gösterir.
            </p>
            <div className="landing-hero-actions">
              <Link className="landing-button landing-button--primary" href="/yatirimci-testi">
                Yatırımcı Testini Başlat
                <span aria-hidden="true">→</span>
              </Link>
              <Link className="landing-button landing-button--secondary" href="/piyasalar">
                Piyasaları Keşfet
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="landing-hero-note">Yatırım tavsiyesi değil. Kişisel karar bağlamı.</p>
          </div>

          <div className="landing-preview-wrap">
            <section className="product-preview" aria-label="EkoRota ürün önizlemesi">
              <div className="preview-topbar">
                <div className="preview-brand">
                  <BrandMark />
                  <span>EkoRota</span>
                </div>
                <span className="preview-label">Ürün önizlemesi</span>
              </div>

              <div className="preview-heading">
                <div>
                  <small>Günlük görünüm</small>
                  <h2>Piyasalarda Bugün</h2>
                </div>
                <span>Temsilî veri</span>
              </div>

              <div className="preview-brief">
                <div className="preview-brief-intro">
                  <span>Morning Brief</span>
                  <h3>Bugün bilmen gereken 3 şey</h3>
                  <p>Risk iştahı korunuyor; büyüme şirketlerinde seçici görünüm öne çıkıyor.</p>
                </div>
                <ol>
                  {previewSignals.map((signal) => (
                    <li key={signal.index}>
                      <span>{signal.index}</span>
                      <div><strong>{signal.title}</strong><small>{signal.detail}</small></div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="preview-grid">
                <article className="preview-card preview-card--profile">
                  <div className="preview-card-head"><span>Kişisel görünüm</span><i>Dengeli</i></div>
                  <strong>Profil uyumu</strong>
                  <div className="preview-score"><b>%84</b><span><i /></span></div>
                  <p>Büyüme potansiyeli ile dalgalanma toleransın arasında dengeli bir eşleşme.</p>
                </article>
                <article className="preview-card preview-card--decision">
                  <div className="preview-card-head"><span>Karar bağlamı</span><i>Bugün</i></div>
                  <strong>Önce teyidi izle.</strong>
                  <p>Teknoloji güçlü; fakat piyasa katılımı henüz geniş değil. Pozisyon büyüklüğünü profilinle birlikte değerlendir.</p>
                  <small>Karar sende</small>
                </article>
              </div>
            </section>
          </div>
        </section>

        <section className="landing-trust" id="guven" aria-label="EkoRota güven ilkeleri">
          <div className="landing-shell landing-trust-grid">
            <p>Tek bir doğru cevap yok.<br /><strong>Sana uyan bağlam var.</strong></p>
            <div><span>01</span><strong>Profiline göre</strong><small>Herkese aynı sonuç değil</small></div>
            <div><span>02</span><strong>Nedeni görünür</strong><small>Şeffaf karar desteği</small></div>
            <div><span>03</span><strong>Kontrol sende</strong><small>Tavsiye değil, perspektif</small></div>
          </div>
        </section>

        <section className="landing-approach landing-shell" id="yaklasim" aria-labelledby="approach-title">
          <div className="landing-section-heading">
            <span className="landing-kicker">EkoRota yaklaşımı</span>
            <h2 id="approach-title">Veriyi çoğaltmaz.<br />Kararı sadeleştirir.</h2>
            <p>Piyasanın hızına kapılmadan, kendi yatırım karakterine uygun bir düşünme düzeni kur.</p>
          </div>
          <div className="decision-steps">
            {decisionSteps.map((step) => (
              <article key={step.number}>
                <div><span>{step.number}</span><small>{step.label}</small></div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-experience" id="deneyim">
          <div className="landing-shell experience-panel">
            <div className="experience-copy">
              <span className="landing-kicker">Web sitesinden çalışma alanına</span>
              <h2>Sakin bir giriş.<br />Profesyonel bir çalışma alanı.</h2>
              <p>Landing seni ürüne davet eder. Dashboard ise piyasa bilgisini yoğun, düzenli ve karar odaklı bir çalışma alanına dönüştürür.</p>
              <Link href="/dashboard">Dashboard’u incele <span aria-hidden="true">→</span></Link>
            </div>
            <div className="experience-console" aria-hidden="true">
              <div className="console-line"><span>Piyasa bağlamı</span><i /></div>
              <div className="console-focus"><small>Bugünün odağı</small><strong>Büyüme hisselerinde seçici güç</strong></div>
              <div className="console-metrics">
                <div><small>Risk iştahı</small><strong>Dengeli</strong></div>
                <div><small>Profil uyumu</small><strong>%84</strong></div>
                <div><small>Dikkat</small><strong>Hacim teyidi</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-closing landing-shell">
          <div className="landing-closing-mark"><BrandMark /></div>
          <span className="landing-kicker">Kendi rotanı gör</span>
          <h2>Piyasa değişir.<br />Karar karakterin kalır.</h2>
          <p>EkoRota ile piyasa bilgisini kendi risk anlayışın ve hedeflerin için anlamlı bir bağlama dönüştür.</p>
          <div className="landing-hero-actions landing-closing-actions">
            <Link className="landing-button landing-button--primary" href="/yatirimci-testi">
              Yatırımcı Testini Başlat
              <span aria-hidden="true">→</span>
            </Link>
            <Link className="landing-button landing-button--secondary" href="/piyasalar">Piyasaları Keşfet <span>→</span></Link>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-shell landing-footer-inner">
          <Link className="landing-brand" href="/" aria-label="EkoRota ana sayfa"><BrandMark /><span>EkoRota</span></Link>
          <p>Kişisel yatırım karar platformu.</p>
          <span>© 2026 EkoRota</span>
        </div>
      </footer>
    </div>
  );
}
