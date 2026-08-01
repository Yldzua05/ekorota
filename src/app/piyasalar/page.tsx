"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ThemeToggle, useEkoRotaTheme } from "@/components/theme-toggle";
import { TradingViewChart } from "@/components/tradingview-chart";

type Market = {
  symbol: string;
  name: string;
  category: "Endeksler" | "Hisseler" | "Kripto" | "Emtialar";
  price: string;
  change: number;
  dailyChange?: number;
  isLive?: boolean;
  currency: string;
  open: string;
  high: string;
  low: string;
  volume: string;
  primaryStatLabel?: string;
  dataStatus?: CryptoDataStatus;
};

type MarketQuote = {
  symbol: "AAPL" | "NVDA";
  price: number;
  change: number;
  percentChange: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
};

type CryptoSymbol = "BTC" | "ETH";
type CryptoDataStatus = "loading" | "ready" | "error";

type CryptoMarketQuote = {
  symbol: CryptoSymbol;
  name: string;
  price: number;
  change24h: number;
  percentChange24h: number;
  high24h: number;
  low24h: number;
  marketCap: number;
  volume24h: number;
  lastUpdated: string;
};

type TestProfile = "Düşük Risk" | "Dengeli" | "Yüksek Risk";

type ProfileDecision = {
  alignment: number;
  riskLevel: string;
  reason: string;
  attention: string;
};

const markets: Market[] = [
  {
    symbol: "SPY",
    name: "SPDR S&P 500 ETF",
    category: "Endeksler",
    price: "641,42",
    change: 0.38,
    currency: "USD",
    open: "638,94",
    high: "642,71",
    low: "637,11",
    volume: "2,84 Mr",
  },
  {
    symbol: "NDX",
    name: "Nasdaq 100 CFD",
    category: "Endeksler",
    price: "23.418,09",
    change: 0.62,
    currency: "USD",
    open: "23.251,84",
    high: "23.461,37",
    low: "23.198,42",
    volume: "4,12 Mr",
  },
  {
    symbol: "AAPL",
    name: "Apple",
    category: "Hisseler",
    price: "213,88",
    change: -0.31,
    currency: "USD",
    open: "214,72",
    high: "216,08",
    low: "212,91",
    volume: "46,8 Mn",
  },
  {
    symbol: "NVDA",
    name: "NVIDIA",
    category: "Hisseler",
    price: "178,26",
    change: 1.42,
    currency: "USD",
    open: "175,44",
    high: "179,12",
    low: "174,89",
    volume: "182,4 Mn",
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    category: "Kripto",
    price: "—",
    change: 0,
    currency: "USD",
    open: "—",
    high: "—",
    low: "—",
    volume: "—",
    primaryStatLabel: "Piyasa Değeri",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    category: "Kripto",
    price: "—",
    change: 0,
    currency: "USD",
    open: "—",
    high: "—",
    low: "—",
    volume: "—",
    primaryStatLabel: "Piyasa Değeri",
  },
  {
    symbol: "XAU",
    name: "Altın",
    category: "Emtialar",
    price: "3.384,72",
    change: 0.27,
    currency: "USD",
    open: "3.371,48",
    high: "3.397,11",
    low: "3.362,05",
    volume: "—",
  },
  {
    symbol: "BRENT",
    name: "Brent Petrol",
    category: "Emtialar",
    price: "72,44",
    change: -0.74,
    currency: "USD",
    open: "73,08",
    high: "73,41",
    low: "72,18",
    volume: "—",
  },
];

const categories = ["Tümü", "Endeksler", "Hisseler", "Kripto", "Emtialar"];
const liveSymbols = ["AAPL", "NVDA"] as const;
const cryptoSymbols: CryptoSymbol[] = ["BTC", "ETH"];
const testProfiles: TestProfile[] = ["Düşük Risk", "Dengeli", "Yüksek Risk"];
const tradingViewSymbols: Record<string, string> = {
  SPY: "AMEX:SPY",
  NDX: "OANDA:NAS100USD",
  AAPL: "NASDAQ:AAPL",
  NVDA: "NASDAQ:NVDA",
  BTC: "BINANCE:BTCUSDT",
  ETH: "BINANCE:ETHUSDT",
  XAU: "OANDA:XAUUSD",
  BRENT: "TVC:UKOIL",
};

const profileDecisions: Record<"AAPL" | "NVDA" | "BTC", Record<TestProfile, ProfileDecision>> = {
  AAPL: {
    "Düşük Risk": {
      alignment: 84,
      riskLevel: "Düşük-Orta",
      reason: "Büyük ölçekli ve görece dengeli yapısı nedeniyle düşük risk profiline diğer büyüme hisselerine göre daha uyumlu olabilir.",
      attention: "Portföyde teknoloji yoğunluğu kontrol edilmeli.",
    },
    Dengeli: {
      alignment: 90,
      riskLevel: "Orta",
      reason: "Güçlü bilanço yapısı ve büyüme niteliği, dengeli profilde istikrar ile getiri arayışını birlikte destekleyebilir.",
      attention: "Değerleme seviyesi ve ürün gelirlerinin çeşitliliği izlenmeli.",
    },
    "Yüksek Risk": {
      alignment: 78,
      riskLevel: "Orta",
      reason: "Kaliteli büyüme özelliği taşısa da daha yüksek dalgalanma arayan bir profile göre fiyat hareketleri sınırlı kalabilir.",
      attention: "Daha yüksek riskli varlıklarla birlikte toplam teknoloji maruziyeti değerlendirilmeli.",
    },
  },
  NVDA: {
    "Düşük Risk": {
      alignment: 48,
      riskLevel: "Yüksek",
      reason: "Yüksek volatilite nedeniyle düşük risk profiliyle sınırlı uyum gösterir.",
      attention: "Pozisyon büyüklüğü ve dalgalanma toleransı önemlidir.",
    },
    Dengeli: {
      alignment: 72,
      riskLevel: "Yüksek",
      reason: "Güçlü büyüme potansiyeli dengeli profile katkı sağlayabilir; ancak fiyat oynaklığı toplam risk seviyesini artırır.",
      attention: "Portföy içindeki ağırlık ve yarı iletken sektör yoğunluğu sınırlandırılmalı.",
    },
    "Yüksek Risk": {
      alignment: 91,
      riskLevel: "Yüksek",
      reason: "Büyüme ve volatilite toleransı yüksek profil için daha uyumlu olabilir.",
      attention: "Kazanç açıklamaları ve sert fiyat hareketleri izlenmeli.",
    },
  },
  BTC: {
    "Düşük Risk": {
      alignment: 25,
      riskLevel: "Çok Yüksek",
      reason: "Keskin fiyat hareketleri ve yüksek belirsizlik, düşük risk profilinin sermaye koruma önceliğiyle sınırlı uyum gösterir.",
      attention: "Toplam portföy ağırlığı ve kayıp toleransı özellikle dikkatle ele alınmalı.",
    },
    Dengeli: {
      alignment: 55,
      riskLevel: "Çok Yüksek",
      reason: "Çeşitlendirme potansiyeli bulunsa da yüksek oynaklık dengeli profilin risk sınırlarını zorlayabilir.",
      attention: "Likidite ihtiyacı ve diğer riskli varlıklarla toplam korelasyon izlenmeli.",
    },
    "Yüksek Risk": {
      alignment: 88,
      riskLevel: "Çok Yüksek",
      reason: "Yüksek dalgalanma toleransı ve uzun vadeli risk kabulü olan profille daha güçlü uyum gösterebilir.",
      attention: "Piyasa döngüsü, saklama riski ve sert geri çekilmeler hesaba katılmalı.",
    },
  },
};

const priceFormatter = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const compactCurrencyFormatter = new Intl.NumberFormat("tr-TR", {
  notation: "compact",
  maximumFractionDigits: 2,
});

function isCryptoSymbol(symbol: string): symbol is CryptoSymbol {
  return symbol === "BTC" || symbol === "ETH";
}

function getProfileDecision(market: Market, profile: TestProfile): ProfileDecision {
  if (market.symbol === "AAPL" || market.symbol === "NVDA" || market.symbol === "BTC") {
    return profileDecisions[market.symbol][profile];
  }

  const categoryAlignment = {
    "Düşük Risk": { Endeksler: 82, Hisseler: 60, Kripto: 28, Emtialar: 68 },
    Dengeli: { Endeksler: 88, Hisseler: 76, Kripto: 52, Emtialar: 72 },
    "Yüksek Risk": { Endeksler: 65, Hisseler: 82, Kripto: 86, Emtialar: 58 },
  }[profile][market.category];

  const riskLevel = market.category === "Kripto"
    ? "Çok Yüksek"
    : market.category === "Hisseler"
      ? "Orta-Yüksek"
      : market.category === "Emtialar"
        ? "Orta"
        : "Düşük-Orta";

  return {
    alignment: categoryAlignment,
    riskLevel,
    reason: `${market.name}, ${profile.toLocaleLowerCase("tr")} profil için varlık sınıfının tipik oynaklığı ve çeşitlendirme niteliği üzerinden değerlendirildi.`,
    attention: "Portföy içindeki toplam ağırlık, yatırım süresi ve benzer varlıklara maruziyet birlikte izlenmeli.",
  };
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span className="brand-focus" />
      <span className="brand-leg" />
    </span>
  );
}

export default function MarketsPage() {
  const appTheme = useEkoRotaTheme();
  const [activeSymbol, setActiveSymbol] = useState("SPY");
  const [category, setCategory] = useState("Tümü");
  const [query, setQuery] = useState("");
  const [testProfile, setTestProfile] = useState<TestProfile>("Dengeli");
  const [liveQuotes, setLiveQuotes] = useState<Partial<Record<MarketQuote["symbol"], MarketQuote>>>({});
  const [cryptoQuotes, setCryptoQuotes] = useState<Partial<Record<CryptoSymbol, CryptoMarketQuote>>>({});
  const [cryptoStatuses, setCryptoStatuses] = useState<Record<CryptoSymbol, CryptoDataStatus>>({
    BTC: "loading",
    ETH: "loading",
  });

  const loadCryptoQuote = useCallback(async (symbol: CryptoSymbol, signal: AbortSignal) => {
    try {
      const response = await fetch(`/api/market/crypto?symbol=${symbol}`, {
        signal,
      });

      if (!response.ok) {
        throw new Error(`Crypto quote request failed for ${symbol}.`);
      }

      const quote = (await response.json()) as CryptoMarketQuote;

      if (signal.aborted) {
        return;
      }

      setCryptoQuotes((current) => ({
        ...current,
        [symbol]: quote,
      }));
      setCryptoStatuses((current) => ({
        ...current,
        [symbol]: "ready",
      }));
    } catch {
      if (signal.aborted) {
        return;
      }

      setCryptoStatuses((current) => ({
        ...current,
        [symbol]: "error",
      }));
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadLiveQuotes() {
      const results = await Promise.allSettled(
        liveSymbols.map(async (symbol) => {
          const response = await fetch(`/api/market/quote?symbol=${symbol}`, {
            signal: controller.signal,
          });

          if (!response.ok) {
            throw new Error(`Quote request failed for ${symbol}.`);
          }

          return (await response.json()) as MarketQuote;
        }),
      );

      if (controller.signal.aborted) {
        return;
      }

      const quotes: Partial<Record<MarketQuote["symbol"], MarketQuote>> = {};

      for (const result of results) {
        if (result.status === "fulfilled") {
          quotes[result.value.symbol] = result.value;
        }
      }

      setLiveQuotes(quotes);
    }

    void loadLiveQuotes();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadInitialCryptoQuotes() {
      await Promise.all(
        cryptoSymbols.map((symbol) => loadCryptoQuote(symbol, controller.signal)),
      );
    }

    void loadInitialCryptoQuotes();

    return () => controller.abort();
  }, [loadCryptoQuote]);

  useEffect(() => {
    if (!isCryptoSymbol(activeSymbol)) {
      return;
    }

    const selectedCryptoSymbol = activeSymbol;
    const controller = new AbortController();
    let requestInFlight = false;

    async function refreshSelectedCrypto() {
      if (document.visibilityState !== "visible" || requestInFlight) {
        return;
      }

      requestInFlight = true;

      try {
        await loadCryptoQuote(selectedCryptoSymbol, controller.signal);
      } finally {
        requestInFlight = false;
      }
    }

    const intervalId = window.setInterval(() => {
      void refreshSelectedCrypto();
    }, 30_000);

    function handleVisibilityChange() {
      if (document.visibilityState === "visible") {
        void refreshSelectedCrypto();
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      controller.abort();
    };
  }, [activeSymbol, loadCryptoQuote]);

  const resolvedMarkets = useMemo(
    () =>
      markets.map((market) => {
        if (isCryptoSymbol(market.symbol)) {
          const cryptoQuote = cryptoQuotes[market.symbol];
          const dataStatus = cryptoStatuses[market.symbol];

          if (!cryptoQuote) {
            return {
              ...market,
              dataStatus,
            };
          }

          return {
            ...market,
            price: priceFormatter.format(cryptoQuote.price),
            change: cryptoQuote.percentChange24h,
            dailyChange: cryptoQuote.change24h,
            open: compactCurrencyFormatter.format(cryptoQuote.marketCap),
            high: priceFormatter.format(cryptoQuote.high24h),
            low: priceFormatter.format(cryptoQuote.low24h),
            volume: compactCurrencyFormatter.format(cryptoQuote.volume24h),
            isLive: true,
            dataStatus,
          };
        }

        const quote = liveQuotes[market.symbol as MarketQuote["symbol"]];

        if (!quote) {
          return market;
        }

        return {
          ...market,
          price: priceFormatter.format(quote.price),
          change: quote.percentChange,
          dailyChange: quote.change,
          open: priceFormatter.format(quote.open),
          high: priceFormatter.format(quote.high),
          low: priceFormatter.format(quote.low),
          isLive: true,
        };
      }),
    [cryptoQuotes, cryptoStatuses, liveQuotes],
  );

  const active = resolvedMarkets.find((market) => market.symbol === activeSymbol) ?? resolvedMarkets[0];
  const activeCryptoStatus = isCryptoSymbol(active.symbol)
    ? cryptoStatuses[active.symbol]
    : undefined;
  const profileDecision = getProfileDecision(active, testProfile);
  const tradingViewSymbol = tradingViewSymbols[active.symbol] ?? "AMEX:SPY";
  const badgeLabel = activeCryptoStatus === "error" && active.isLive
    ? "Son fiyat · TradingView"
    : active.isLive
      ? "Canlı fiyat · TradingView"
      : "TradingView grafik";
  const visibleMarkets = resolvedMarkets.filter((market) => {
    const categoryMatches = category === "Tümü" || market.category === category;
    const queryMatches = `${market.symbol} ${market.name}`
      .toLocaleLowerCase("tr")
      .includes(query.toLocaleLowerCase("tr"));
    return categoryMatches && queryMatches;
  });

  return (
    <main className="markets-page">
      <header className="market-header">
        <Link className="brand market-brand" href="/" aria-label="EkoRota ana sayfa">
          <BrandMark />
          <span>EkoRota</span>
        </Link>
        <nav aria-label="Piyasalar menüsü">
          <Link className="active" href="/piyasalar" aria-current="page">Piyasalar</Link>
          <Link href="/yatirimci-testi">Yatırımcı Testi</Link>
        </nav>
        <div className="market-header-actions">
          <ThemeToggle className="market-theme-toggle" />
          <div className="demo-badge"><i /> {badgeLabel}</div>
        </div>
      </header>

      <div className="market-workspace">
        <aside className="market-sidebar">
          <div className="market-sidebar-title">
            <div>
              <span>Piyasa keşfi</span>
              <strong>Varlıklar</strong>
            </div>
            <span className="asset-count">{markets.length}</span>
          </div>

          <label className="market-search">
            <span aria-hidden="true">⌕</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Sembol veya varlık ara"
              aria-label="Sembol veya varlık ara"
            />
          </label>

          <div className="market-categories" aria-label="Piyasa kategorileri">
            {categories.map((item) => (
              <button
                className={category === item ? "active" : ""}
                key={item}
                onClick={() => setCategory(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="market-list" role="list">
            <div className="market-list-head">
              <span>Varlık</span>
              <span>Son / %</span>
            </div>
            {visibleMarkets.map((market) => (
              <button
                className={active.symbol === market.symbol ? "market-row active" : "market-row"}
                key={market.symbol}
                onClick={() => setActiveSymbol(market.symbol)}
                type="button"
              >
                <span className="market-symbol">
                  <i>{market.symbol.slice(0, 1)}</i>
                  <span>
                    <strong>{market.symbol}</strong>
                    <small>{market.name}</small>
                  </span>
                </span>
                <span className="market-quote">
                  <strong>{market.price}</strong>
                  {market.dataStatus && !market.isLive ? (
                    <small className={market.dataStatus === "error" ? "quote-error" : "quote-loading"}>
                      {market.dataStatus === "error" ? "Alınamıyor" : "Yükleniyor"}
                    </small>
                  ) : (
                    <small className={market.change >= 0 ? "positive" : "negative"}>
                      {market.change >= 0 ? "+" : ""}
                      {market.change.toFixed(2)}%
                    </small>
                  )}
                </span>
              </button>
            ))}
          </div>
        </aside>

        <section className="market-main">
          <div className="market-toolbar">
            <div className="selected-asset">
              <span className="asset-logo">{active.symbol.slice(0, 1)}</span>
              <div>
                <span>{active.name}</span>
                <strong>
                  {active.price} <small>{active.currency}</small>
                </strong>
              </div>
              {activeCryptoStatus && !active.isLive ? (
                <span className="change-pill neutral">
                  {activeCryptoStatus === "error" ? "Veri alınamadı" : "Yükleniyor"}
                </span>
              ) : (
                <span className={active.change >= 0 ? "change-pill positive" : "change-pill negative"}>
                  {active.dailyChange !== undefined && (
                    <>{active.dailyChange >= 0 ? "+" : ""}{active.dailyChange.toFixed(2)} · </>
                  )}
                  {active.change >= 0 ? "+" : ""}{active.change.toFixed(2)}%
                </span>
              )}
            </div>
            <dl className="market-stats">
              <div><dt>{active.primaryStatLabel ?? "Açılış"}</dt><dd>{active.open}</dd></div>
              <div><dt>{isCryptoSymbol(active.symbol) ? "24s Yüksek" : "Yüksek"}</dt><dd>{active.high}</dd></div>
              <div><dt>{isCryptoSymbol(active.symbol) ? "24s Düşük" : "Düşük"}</dt><dd>{active.low}</dd></div>
              <div><dt>{isCryptoSymbol(active.symbol) ? "24s Hacim" : "Hacim"}</dt><dd>{active.volume}</dd></div>
            </dl>
          </div>

          {activeCryptoStatus === "loading" && !active.isLive && (
            <p className="crypto-data-status loading">Kripto verisi yükleniyor.</p>
          )}
          {activeCryptoStatus === "error" && (
            <p className="crypto-data-status error">
              Kripto verisi şu anda alınamıyor.
              {active.isLive && <span> Son başarılı veriler gösteriliyor.</span>}
            </p>
          )}

          <div className="tradingview-chart-shell">
            <TradingViewChart
              key={tradingViewSymbol}
              label={active.name}
              symbol={tradingViewSymbol}
              theme={appTheme}
            />
          </div>
          <p className={isCryptoSymbol(active.symbol) ? "tradingview-data-note with-provider-note" : "tradingview-data-note"}>
            <span>Grafik verisi sembol ve borsaya göre gerçek zamanlı, gecikmeli veya gün sonu olabilir.</span>
            {isCryptoSymbol(active.symbol) && (
              <span>Grafik ve fiyat özeti farklı veri sağlayıcılarından geldiği için küçük fiyat farkları oluşabilir.</span>
            )}
          </p>
        </section>

        <aside className="market-insights">
          <div className="insights-heading">
            <span>Karar desteği</span>
            <small>Demo profil</small>
          </div>

          <div className="profile-selector">
            <span>Test Profili</span>
            <div role="group" aria-label="Demo yatırımcı profili">
              {testProfiles.map((profile) => (
                <button
                  className={testProfile === profile ? "active" : ""}
                  key={profile}
                  onClick={() => setTestProfile(profile)}
                  type="button"
                >
                  {profile}
                </button>
              ))}
            </div>
          </div>

          <article className="profile-decision-card">
            <header>
              <div><small>Seçili varlık</small><strong>{active.symbol} · {active.name}</strong></div>
              <span>{testProfile}</span>
            </header>

            <div className="profile-alignment">
              <div><small>Profil uyumu</small><strong>%{profileDecision.alignment}</strong></div>
              <div><small>Risk seviyesi</small><strong>{profileDecision.riskLevel}</strong></div>
            </div>
            <div className="profile-alignment-meter" aria-label={`Profil uyumu yüzde ${profileDecision.alignment}`}>
              <span style={{ width: `${profileDecision.alignment}%` }} />
            </div>

            <section>
              <small>Neden</small>
              <p>{profileDecision.reason}</p>
            </section>
            <section>
              <small>Dikkat</small>
              <p>{profileDecision.attention}</p>
            </section>
          </article>

          <div className="profile-product-message">
            <strong>Piyasa herkese aynı.</strong>
            <span>Karar herkes için farklı.</span>
          </div>

          <div className="profile-legal-note">
            <strong>Demo değerlendirme</strong>
            <p>Bu içerik yatırım tavsiyesi değildir. Gerçek kullanıcı profili veya kişiselleştirilmiş öneri içermez.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
