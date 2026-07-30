import { BrandMark } from "@/components/brand-mark";

const Arrow = () => <span aria-hidden="true">↗</span>;

function SignalIcon({ type }: { type: "brief" | "profile" | "sanctu" }) {
  return (
    <span className={`signal-icon signal-icon--${type}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

export default function Home() {
  const isProduction = process.env.NODE_ENV === "production";

  return (
    <main>
      <header className="site-header shell">
        <a className="brand" href="#top" aria-label="EkoRota ana sayfa">
          <BrandMark />
          <span>EkoRota</span>
        </a>

        <nav className="desktop-nav" aria-label="Ana menü">
          <a href="/piyasalar">Piyasalar</a>
          <a href="#nasil-calisir">Nasıl çalışır?</a>
          <a href="#yatirimci-testi">Yatırımcı Testi</a>
          <a href="#sanctu">Sanctu</a>
        </nav>

        {isProduction ? (
          <span className="header-cta">KAPALI BETA</span>
        ) : (
          <a className="header-cta" href="/giris">
            Giriş yap <Arrow />
          </a>
        )}
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Yapay zekâ destekli piyasa netliği
          </div>
          <h1>
            Gürültüden kurtul.
            <br />
            <em>Rotanı bul.</em>
          </h1>
          <p>
            EkoRota; haberleri, verileri ve piyasa sinyallerini tek bir sakin
            görünümde birleştirir. Ne alacağını söylemez. Daha net düşünmen için
            önemli olanı görünür kılar.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#yatirimci-testi">
              Yatırımcı Testini Başlat <Arrow />
            </a>
            <a className="button button-secondary" href="#nasil-calisir">
              EkoRota’yı keşfet
            </a>
          </div>
          <span className="micro-copy">
            Ücretsiz · 4 dakika · Kredi kartı gerekmez
          </span>
        </div>

        <div className="hero-visual" aria-label="EkoRota ürün önizlemesi">
          <div className="noise-field" aria-hidden="true">
            <span>AL!</span>
            <span>SON DAKİKA</span>
            <span>10X</span>
            <span>HEDEF FİYAT</span>
            <span>SAT!</span>
            <span>TÜYO</span>
          </div>
          <div className="route-line" aria-hidden="true" />
          <div className="insight-card">
            <div className="insight-top">
              <span className="insight-label">
                <span className="live-dot" /> Günlük görünüm
              </span>
              <span className="insight-time">08:45</span>
            </div>
            <h2>Bugün bilmen gereken 3 şey</h2>
            <div className="insight-list">
              <article>
                <span className="rank">01</span>
                <div>
                  <strong>Risk iştahı dengeleniyor</strong>
                  <p>Hacim ve oynaklık verileri normalleşme sinyali veriyor.</p>
                </div>
                <span className="signal">Önemli</span>
              </article>
              <article>
                <span className="rank">02</span>
                <div>
                  <strong>Bankacılıkta ayrışma</strong>
                  <p>Sektör içindeki güç farkı son beş günün üzerine çıktı.</p>
                </div>
                <span className="signal signal-muted">İzle</span>
              </article>
              <article>
                <span className="rank">03</span>
                <div>
                  <strong>Gündemin ortak noktası</strong>
                  <p>42 haber, aynı gelişmenin fiyatlama etkisine işaret ediyor.</p>
                </div>
                <span className="signal signal-muted">Özet</span>
              </article>
            </div>
            <div className="insight-footer">
              <span>1.248 kaynak tarandı</span>
              <span>Son güncelleme 2 dk önce</span>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="EkoRota yaklaşımı">
        <div className="shell trust-inner">
          <span>Veriye dayalı</span>
          <span>Kaynağı görünür</span>
          <span>Karar senin</span>
          <span>Gürültüden arındırılmış</span>
        </div>
      </section>

      <section className="section shell" id="nasil-calisir">
        <div className="section-heading">
          <span className="kicker">Tek platform, üç katman</span>
          <h2>Piyasayı tanı. Kendini tanı. Rotanı koru.</h2>
          <p>
            EkoRota yalnızca daha fazla veri göstermez; doğru bilgiyi, senin
            yatırım davranışınla birlikte anlamlandırır.
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <SignalIcon type="brief" />
            <span className="feature-number">01</span>
            <h3>EkoRota</h3>
            <p>
              Piyasa verisini, haber akışını ve tekrar eden yorumları süzer.
              Günün gerçekten önemli gelişmelerini sade biçimde sunar.
            </p>
            <a href="#erken-erisim">Piyasa görünümünü keşfet <Arrow /></a>
          </article>
          <article className="feature-card feature-card--warm" id="yatirimci-testi">
            <SignalIcon type="profile" />
            <span className="feature-number">02</span>
            <h3>Yatırımcı Testi</h3>
            <p>
              Risk yaklaşımını, karar alışkanlıklarını ve yatırım süreni analiz
              eder. Sana ait yatırımcı profilini birkaç dakikada görünür kılar.
            </p>
            <a href="#erken-erisim">Profilini keşfet <Arrow /></a>
          </article>
          <article className="feature-card feature-card--dark" id="sanctu">
            <SignalIcon type="sanctu" />
            <span className="feature-number">03</span>
            <h3>Sanctu</h3>
            <p>
              Yatırım tezini ve kişisel kurallarını hatırlar. Piyasa
              hareketlendiğinde, kendi rotandan uzaklaşıp uzaklaşmadığını
              gösterir.
            </p>
            <a href="#erken-erisim">Sanctu’yu tanı <Arrow /></a>
          </article>
        </div>
      </section>

      <section className="sanctu-section">
        <div className="shell sanctu-layout">
          <div className="sanctu-copy">
            <span className="kicker kicker-light">Kişisel karar disiplini</span>
            <h2>Piyasa değişir. Sanctu, neden başladığını hatırlar.</h2>
            <p>
              Karar günlüğün, yatırım tezlerin ve risk sınırların tek yerde.
              Sanctu sana emir vermez; kendi koyduğun kuralları, tam ihtiyacın
              olduğu anda önüne getirir.
            </p>
            <ul>
              <li><span>01</span> Tez hafızası</li>
              <li><span>02</span> Davranış uyarıları</li>
              <li><span>03</span> Kişisel yatırım kuralları</li>
            </ul>
          </div>

          <div className="sanctu-panel">
            <div className="sanctu-panel-top">
              <span>Sanctu</span>
              <span className="status-pill">Aktif</span>
            </div>
            <div className="sanctu-message">
              <span className="sanctu-symbol">S</span>
              <div>
                <small>Karar kontrolü</small>
                <strong>Bu hareket planınla uyumlu mu?</strong>
                <p>
                  Üç hafta önce bu varlık için “kısa vadeli fiyat hareketiyle
                  karar vermeyeceğim” notunu eklemiştin.
                </p>
              </div>
            </div>
            <div className="rule-row">
              <span>Portföy sınırı</span>
              <strong>%12 / %15</strong>
            </div>
            <div className="rule-meter"><span /></div>
            <div className="sanctu-actions">
              <span>Tezimi görüntüle</span>
              <span>Karar günlüğüne ekle</span>
            </div>
          </div>
        </div>
      </section>

      <section className="closing shell" id="erken-erisim">
        <div className="closing-mark"><BrandMark /></div>
        <span className="kicker">EkoRota yakında</span>
        <h2>Önce kendini tanı.<br />Sonra kendi rotanı çiz.</h2>
        <p>
          İlk kullanıcılar arasında yer al. Ürün geliştikçe haberdar ol ve
          EkoRota’nın şekillenmesine katkı sağla.
        </p>
        {isProduction ? (
          <span className="button button-primary">KAPALI BETA</span>
        ) : (
          <a className="button button-primary" href="/kayit">
            Ücretsiz hesap oluştur <Arrow />
          </a>
        )}
      </section>

      <footer className="site-footer shell">
        <a className="brand" href="#top" aria-label="EkoRota ana sayfa">
          <BrandMark />
          <span>EkoRota</span>
        </a>
        <p>Gürültüden kurtul. Rotanı bul.</p>
        <span>© 2026 EkoRota</span>
      </footer>
    </main>
  );
}
